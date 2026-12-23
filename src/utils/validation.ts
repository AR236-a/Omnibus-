import { z } from 'zod';

/**
 * Validation constants synced verbatim with firebase-blueprint.json
 */
export const ID_PATTERN = /^[a-zA-Z0-9_\-]+$/;
export const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
export const PHONE_PATTERN = /^[+\d][\d\s\-]{5,24}$/;

export const COACH_CLASSES = [
  'AC_SLEEPER_2_1',
  'AC_SEATER_2_2',
  'VOLVO_MULTI_AXLE_SLEEPER',
  'EV_LUXURY_COACH',
  'NON_AC_SEATER',
  'RTC_EXPRESS',
] as const;

export const SEAT_TYPES = [
  'LOWER_WINDOW_SLEEPER',
  'UPPER_SINGLE_SLEEPER',
  'FRONT_RECLINER_WINDOW',
  'LOWER_AISLE',
  'ANY',
] as const;

export const LIVE_STATUSES = [
  'On Time',
  'Delayed',
  'Departed',
  'Arrived',
  'Boarding',
] as const;

export const passengerSchema = z.object({
  seatId: z.string().min(1).max(32),
  seatNumber: z.string().min(1).max(32),
  name: z.string().trim().min(2, 'Passenger name must be at least 2 characters').max(120),
  age: z.number().int().min(1, 'Minimum age is 1').max(120, 'Maximum age is 120'),
  gender: z.enum(['male', 'female', 'other']),
  isPrimary: z.boolean().optional(),
});

export const bookingValidateRequestSchema = z.object({
  coachClass: z.enum(COACH_CLASSES),
  baseSeatPrices: z.array(z.number().min(50).max(50000)).min(1).max(6),
  passengers: z.array(passengerSchema).min(1).max(6),
  contactEmail: z.string().trim().email('Enter a valid email address').max(180),
  contactPhone: z
    .string()
    .trim()
    .regex(PHONE_PATTERN, 'Enter a valid phone number')
    .max(32),
  includeInsurance: z.boolean(),
  promoCode: z.string().trim().max(32).optional().default(''),
});

export const refundQuoteRequestSchema = z.object({
  departureDate: z.string().regex(DATE_PATTERN, 'Invalid date format (YYYY-MM-DD)'),
  departureTime: z.string().trim().max(16).optional(),
  totalAmountPaid: z.number().min(0).max(250000),
});

export const routeFormSchema = z.object({
  id: z.string().regex(ID_PATTERN).min(1).max(128).optional(),
  busNumber: z.string().trim().min(4, 'Bus number is required').max(32),
  operatorName: z.string().trim().min(2, 'Operator name is required').max(120),
  operatorType: z.enum(['RTC', 'PRIVATE', 'EV_FLEET']),
  coachName: z.string().trim().min(2).max(160),
  coachClass: z.enum(COACH_CLASSES),
  sourceCity: z.string().trim().min(2, 'Origin city required').max(80),
  sourceState: z.string().trim().max(80).default('India'),
  sourceStand: z.string().trim().min(2, 'Origin stand required').max(180),
  destCity: z.string().trim().min(2, 'Destination city required').max(80),
  destState: z.string().trim().max(80).default('India'),
  destStand: z.string().trim().min(2, 'Destination stand required').max(180),
  departureTime: z.string().trim().min(4).max(16),
  arrivalTime: z.string().trim().min(4).max(16),
  duration: z.string().trim().max(32).default('10h 00m'),
  distanceKm: z.number().min(10).max(5000).default(500),
  baseFare: z.number().min(100, 'Minimum fare is ₹100').max(50000),
  surgeMultiplier: z.number().min(0.5, 'Min 0.5x').max(4, 'Max 4.0x'),
  surgeReason: z.string().trim().max(160).optional().default('Standard Base Fare'),
  totalSeatsCount: z.number().int().min(10).max(80),
  active: z.boolean().default(true),
  liveStatus: z.enum(LIVE_STATUSES).default('On Time'),
  delayMinutes: z.number().int().min(0).max(1440).default(0),
  liveSpeedKmph: z.number().min(0).max(140).default(68),
  nextStop: z.string().trim().max(140).optional().default('Expressway Toll Plaza'),
  nextStopEta: z.string().trim().max(60).optional().default('22 mins'),
  driverName: z.string().trim().max(100).optional().default('Assigned Captain'),
  driverPhone: z.string().trim().max(32).optional().default('+91 98765 43210'),
});

export const csvBookingRowSchema = z.object({
  pnr: z.string().max(32),
  operatorName: z.string().max(120),
  route: z.string().max(180),
  departureDate: z.string().max(20),
  seats: z.string().max(120),
  passengers: z.number().int().min(0).max(20),
  totalAmountPaid: z.number().min(0).max(500000),
  refundAmount: z.number().min(0).max(500000),
  status: z.string().max(32),
});

export function computeFareBreakdown(params: {
  coachClass: string;
  baseSeatPrices: number[];
  includeInsurance: boolean;
  promoCode?: string;
}) {
  const baseFare = Math.round(params.baseSeatPrices.reduce((acc, p) => acc + p, 0));
  const taxAmount = Math.round(baseFare * 0.05);
  const insuranceAmount = params.includeInsurance ? params.baseSeatPrices.length * 15 : 0;
  const code = (params.promoCode || '').trim().toUpperCase();

  let discountAmount = 0;
  let promoMessage = '';
  let promoValid = true;

  if (code === '') {
    promoMessage = '';
  } else if (code === 'FIRSTBUS') {
    discountAmount = Math.min(150, baseFare);
    promoMessage = `Flat ₹${discountAmount} OFF applied via FIRSTBUS`;
  } else if (code === 'BHARAT10') {
    discountAmount = Math.round(baseFare * 0.1);
    promoMessage = `10% OFF (₹${discountAmount}) applied via BHARAT10`;
  } else if (code === 'EVGREEN' && params.coachClass === 'EV_LUXURY_COACH') {
    discountAmount = Math.min(200, baseFare);
    promoMessage = `Zero Emission Saver: ₹${discountAmount} OFF applied`;
  } else if (code === 'EVGREEN') {
    promoValid = false;
    promoMessage = 'EVGREEN applies only to Electric AC Coaches';
  } else {
    promoValid = false;
    promoMessage = 'Invalid coupon code. Try FIRSTBUS, BHARAT10, or EVGREEN';
  }

  const totalAmountPaid = Math.max(0, baseFare + taxAmount + insuranceAmount - discountAmount);
  return {
    baseFare,
    taxAmount,
    insuranceAmount,
    discountAmount,
    totalAmountPaid,
    promoCode: promoValid ? code : '',
    promoValid,
    promoMessage,
  };
}

export function computeRefundQuote(
  departureDate: string,
  totalAmountPaid: number,
  departureTime?: string
) {
  const now = new Date();
  const timeMatch = (departureTime || '').match(/^(\d{1,2}):(\d{2})/);
  const hh = timeMatch ? String(Math.min(23, Math.max(0, Number(timeMatch[1])))).padStart(2, '0') : '20';
  const mm = timeMatch ? String(Math.min(59, Math.max(0, Number(timeMatch[2])))).padStart(2, '0') : '00';
  const dep = new Date(`${departureDate}T${hh}:${mm}:00`);
  const hoursRemaining = (dep.getTime() - now.getTime()) / (1000 * 60 * 60);

  let refundPercent = 90;
  let policyLabel = 'Standard (>24h before departure): 90% refund';
  if (hoursRemaining < 4) {
    refundPercent = 20;
    policyLabel = 'Last-minute (<4h before departure): 20% refund';
  } else if (hoursRemaining < 24) {
    refundPercent = 50;
    policyLabel = 'Same-day (4–24h before departure): 50% refund';
  }
  const refundAmount = Math.round((totalAmountPaid * refundPercent) / 100);
  return { refundPercent, refundAmount, policyLabel };
}

export function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function sanitizeId(raw: string, fallback = 'item'): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 120);
  return cleaned.length > 0 ? cleaned : fallback;
}
