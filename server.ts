import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';
import {
  bookingValidateRequestSchema,
  refundQuoteRequestSchema,
  routeFormSchema,
  csvBookingRowSchema,
  computeFareBreakdown,
  computeRefundQuote,
  escapeCsvCell,
} from './src/utils/validation.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.length === 0) {
          callback(null, true);
          return;
        }
        if (allowedOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error('Origin not allowed by CORS'));
      },
      credentials: false,
    })
  );

  app.use(express.json({ limit: '512kb' }));

  // Basic security headers for API responses & OAuth popup compatibility
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    next();
  });

  // Health endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'bharatbus-api', timestamp: new Date().toISOString() });
  });

  // Authoritative booking validation & fare calculation
  app.post('/api/bookings/validate', (req: Request, res: Response) => {
    const parsed = bookingValidateRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.issues.map((i) => ({
          path: i.path.join('.'),
          message: i.message,
        })),
      });
      return;
    }

    const { coachClass, baseSeatPrices, includeInsurance, promoCode, passengers } = parsed.data;
    if (baseSeatPrices.length !== passengers.length) {
      res.status(400).json({
        error: 'Passenger count must match selected seats',
      });
      return;
    }

    const breakdown = computeFareBreakdown({
      coachClass,
      baseSeatPrices,
      includeInsurance,
      promoCode,
    });

    res.json({ valid: true, breakdown });
  });

  // Cancellation refund quote calculator
  app.post('/api/bookings/refund-quote', (req: Request, res: Response) => {
    const parsed = refundQuoteRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid refund request',
        details: parsed.error.issues.map((i) => i.message),
      });
      return;
    }
    const quote = computeRefundQuote(
      parsed.data.departureDate,
      parsed.data.totalAmountPaid,
      parsed.data.departureTime
    );
    res.json(quote);
  });

  // Admin route schedule payload validator
  app.post('/api/routes/validate', (req: Request, res: Response) => {
    const parsed = routeFormSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Route validation failed',
        details: parsed.error.issues.map((i) => ({
          path: i.path.join('.'),
          message: i.message,
        })),
      });
      return;
    }
    const data = parsed.data;
    const currentFare = Math.round((data.baseFare * data.surgeMultiplier) / 10) * 10;
    res.json({
      valid: true,
      route: { ...data, currentFare },
    });
  });

  // CORS-safe Geocoding REST proxy for Google Maps Platform
  app.post('/api/maps/geocode', async (req: Request, res: Response) => {
    const schema = z.object({ address: z.string().trim().min(2).max(240) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Valid address is required' });
      return;
    }

    const apiKey = process.env.GOOGLE_MAPS_SERVER_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      res.status(503).json({ error: 'Geocoding service key is not configured on the server.' });
      return;
    }

    try {
      const url = new URL('https://maps.googleapis.com/maps/api/geocode/json');
      url.searchParams.set('address', parsed.data.address);
      url.searchParams.set('region', 'in');
      url.searchParams.set('key', apiKey);

      const gRes = await fetch(url.toString());
      if (gRes.status === 429) {
        res.status(429).json({ error: 'Google Maps quota exceeded', status: 'RESOURCE_EXHAUSTED' });
        return;
      }
      const payload = (await gRes.json()) as {
        status?: string;
        results?: Array<{
          formatted_address: string;
          geometry: { location: { lat: number; lng: number } };
          place_id: string;
        }>;
      };

      if (payload.status === 'OVER_QUERY_LIMIT') {
        res.status(429).json({ error: 'Google Maps quota exceeded', status: 'RESOURCE_EXHAUSTED' });
        return;
      }

      const first = payload.results?.[0];
      if (!first) {
        res.status(404).json({ error: 'Location not found' });
        return;
      }

      res.json({
        formattedAddress: first.formatted_address,
        location: first.geometry.location,
        placeId: first.place_id,
      });
    } catch {
      res.status(502).json({ error: 'Failed to reach Google Maps Geocoding API' });
    }
  });

  // Safe CSV export generator for Admin bookings ledger
  app.post('/api/exports/bookings-csv', (req: Request, res: Response) => {
    const schema = z.object({ rows: z.array(csvBookingRowSchema).max(500) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid CSV export payload' });
      return;
    }

    const header = [
      'PNR',
      'Operator',
      'Route',
      'Departure Date',
      'Seats',
      'Passengers',
      'Total Paid (INR)',
      'Refund (INR)',
      'Status',
    ].join(',');

    const lines = parsed.data.rows.map((r) =>
      [
        escapeCsvCell(r.pnr),
        escapeCsvCell(r.operatorName),
        escapeCsvCell(r.route),
        escapeCsvCell(r.departureDate),
        escapeCsvCell(r.seats),
        escapeCsvCell(r.passengers),
        escapeCsvCell(r.totalAmountPaid),
        escapeCsvCell(r.refundAmount),
        escapeCsvCell(r.status),
      ].join(',')
    );

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="bharatbus-bookings.csv"');
    res.send([header, ...lines].join('\n'));
  });

  // Mount Vite in dev, or serve static dist in production
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BharatBus full-stack server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
