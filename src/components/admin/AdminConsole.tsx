import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  Pin,
} from '@vis.gl/react-google-maps';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  BarChart3,
  Bus,
  Users,
  MapPin,
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  Download,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Search,
  Database,
  Menu,
  X,
  Send,
} from 'lucide-react';
import {
  BookingTicket,
  CoachClass,
  FirestoreRoute,
  FleetAlert,
  UserProfile,
  UserRole,
} from '../../types';
import {
  createDelayAlert,
  deleteRouteDoc,
  listAllAlertsAdmin,
  listAllBookingsAdmin,
  listAllUsers,
  listRoutes,
  resolveAlertAdmin,
  saveRouteDoc,
  seedInitialRoutes,
  STARTER_ROUTE_COUNT,
  syncMissingStarterRoutes,
  updateBookingAdmin,
  updateUserRole,
} from '../../services/firestoreService';
import { useToast } from '../ToastProvider';
import {
  cleanCityName,
  getCityCoords,
  INDIA_CENTER,
  interpolateLatLng,
} from '../../data/cityCoordinates';
import { ALL_UNIQUE_CITIES } from '../../data/indiaBusDirectory';
import { COACH_CLASSES, LIVE_STATUSES, routeFormSchema, sanitizeId } from '../../utils/validation';

type AdminTab = 'analytics' | 'routes' | 'bookings' | 'users' | 'fleet';

interface AdminConsoleProps {
  currentUser: UserProfile;
  onExit: () => void;
}

const CHART_COLORS = ['#f59e0b', '#10b981', '#38bdf8', '#a855f7', '#fb7185', '#94a3b8'];

export const AdminConsole: React.FC<AdminConsoleProps> = ({ currentUser, onExit }) => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [routes, setRoutes] = useState<FirestoreRoute[]>([]);
  const [bookings, setBookings] = useState<BookingTicket[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [alerts, setAlerts] = useState<FleetAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Filters
  const [routeSearch, setRouteSearch] = useState('');
  const [bookingSearch, setBookingSearch] = useState('');
  const [bookingStatusFilter, setBookingStatusFilter] = useState<string>('ALL');
  const [userSearch, setUserSearch] = useState('');

  // Route modal state
  const [editingRoute, setEditingRoute] = useState<Partial<FirestoreRoute> | null>(null);
  const [isNewRoute, setIsNewRoute] = useState(false);
  const [routeSaving, setRouteSaving] = useState(false);
  const [routeFormError, setRouteFormError] = useState('');

  // Fleet map state
  const [selectedFleetRoute, setSelectedFleetRoute] = useState<FirestoreRoute | null>(null);
  const [delayRouteId, setDelayRouteId] = useState('');
  const [delayMinutes, setDelayMinutes] = useState(20);
  const [delayMessage, setDelayMessage] = useState('');
  const [delaySeverity, setDelaySeverity] = useState<'INFO' | 'WARNING' | 'CRITICAL'>('WARNING');
  const [sendingAlert, setSendingAlert] = useState(false);

  const loadAllData = useCallback(
    async (quiet = false) => {
      if (!quiet) setLoading(true);
      else setRefreshing(true);
      try {
        const [rRes, bRes, uRes, aRes] = await Promise.allSettled([
          listRoutes(),
          listAllBookingsAdmin(),
          listAllUsers(),
          listAllAlertsAdmin(),
        ]);

        const failed: string[] = [];
        if (rRes.status === 'fulfilled') {
          setRoutes(rRes.value);
          if (rRes.value.length > 0 && !delayRouteId) {
            setDelayRouteId(rRes.value[0].id);
          }
        } else {
          failed.push('routes');
        }

        if (bRes.status === 'fulfilled') {
          setBookings(bRes.value);
        } else {
          failed.push('bookings');
        }

        if (uRes.status === 'fulfilled') {
          setUsers(uRes.value);
        } else {
          failed.push('users');
        }

        if (aRes.status === 'fulfilled') {
          setAlerts(aRes.value);
        } else {
          failed.push('alerts');
        }

        if (failed.length > 0) {
          showToast(
            `Unable to load ${failed.join(', ')}. Check admin permissions and connection.`,
            'error'
          );
        }
      } catch {
        showToast('Unable to load admin datasets. Check permissions.', 'error');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [delayRouteId, showToast]
  );

  useEffect(() => {
    loadAllData(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Derived analytics
  const analytics = useMemo(() => {
    const confirmedBookings = bookings.filter((b) => b.status !== 'CANCELLED');
    const cancelledBookings = bookings.filter((b) => b.status === 'CANCELLED');
    const totalRevenue = confirmedBookings.reduce((sum, b) => sum + (b.totalAmountPaid || 0), 0);
    const totalRefunds = cancelledBookings.reduce((sum, b) => sum + (b.refundAmount || 0), 0);
    const totalPassengers = confirmedBookings.reduce(
      (sum, b) => sum + (b.passengers?.length || 1),
      0
    );
    const totalCapacity = routes.filter((r) => r.active).reduce((s, r) => s + r.totalSeatsCount, 0) || 1;
    const avgOccupancy = Math.min(100, Math.round((totalPassengers / totalCapacity) * 100));
    const cancellationRate =
      bookings.length > 0 ? Math.round((cancelledBookings.length / bookings.length) * 100) : 0;

    // Revenue by corridor
    const corridorTotals: Record<string, { route: string; revenue: number; count: number }> = {};
    confirmedBookings.forEach((b) => {
      const key = `${b.sourceCity}–${b.destCity}`;
      if (!corridorTotals[key]) corridorTotals[key] = { route: key, revenue: 0, count: 0 };
      corridorTotals[key].revenue += Math.round(b.totalAmountPaid || 0);
      corridorTotals[key].count += 1;
    });
    const revenueByRoute = Object.values(corridorTotals)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 6);

    // Revenue by date
    const dateTotals: Record<string, { date: string; revenue: number; bookings: number }> = {};
    confirmedBookings.forEach((b) => {
      const key = b.departureDate || b.bookedAt.slice(0, 10);
      if (!dateTotals[key]) dateTotals[key] = { date: key, revenue: 0, bookings: 0 };
      dateTotals[key].revenue += Math.round(b.totalAmountPaid || 0);
      dateTotals[key].bookings += 1;
    });
    const revenueTrend = Object.values(dateTotals).sort((a, b) => (a.date > b.date ? 1 : -1));

    // Coach class split
    const classCounts: Record<string, number> = {};
    routes.forEach((r) => {
      const label = r.coachClass.replace(/_/g, ' ');
      classCounts[label] = (classCounts[label] || 0) + 1;
    });
    const coachSplit = Object.entries(classCounts).map(([name, value]) => ({ name, value }));

    const openSosCount = alerts.filter((a) => a.type === 'SOS' && a.status === 'OPEN').length;
    const delayedRoutesCount = routes.filter((r) => r.delayMinutes > 0).length;

    return {
      totalRevenue,
      totalRefunds,
      totalBookings: bookings.length,
      confirmedBookingsCount: confirmedBookings.length,
      avgOccupancy,
      cancellationRate,
      activeRoutes: routes.filter((r) => r.active).length,
      openSosCount,
      delayedRoutesCount,
      revenueByRoute,
      revenueTrend,
      coachSplit,
    };
  }, [bookings, routes, alerts]);

  const handleSeedRoutes = async () => {
    try {
      const count = await seedInitialRoutes();
      showToast(`Seeded ${count} Pan-India & Jharkhand starter schedules.`, 'success');
      await loadAllData(true);
    } catch {
      showToast('Failed to seed starter routes.', 'error');
    }
  };

  const handleSyncStarterRoutes = async () => {
    try {
      const added = await syncMissingStarterRoutes();
      if (added > 0) {
        showToast(`Added ${added} missing starter route${added === 1 ? '' : 's'}.`, 'success');
      } else {
        showToast(`All ${STARTER_ROUTE_COUNT} starter routes are already synced.`, 'info');
      }
      await loadAllData(true);
    } catch {
      showToast('Failed to sync starter routes.', 'error');
    }
  };

  const openCreateRoute = () => {
    setIsNewRoute(true);
    setRouteFormError('');
    setEditingRoute({
      id: `rt-${Date.now()}`,
      busNumber: 'DL-01-XX-1001',
      operatorName: 'BharatBus Express',
      operatorType: 'PRIVATE',
      coachName: 'Volvo 9600 Multi-Axle AC Sleeper',
      coachClass: 'VOLVO_MULTI_AXLE_SLEEPER',
      sourceCity: 'Delhi',
      sourceState: 'Delhi (NCT)',
      sourceStand: 'ISBT Kashmere Gate',
      destCity: 'Jaipur',
      destState: 'Rajasthan',
      destStand: 'Sindhi Camp Central Bus Stand',
      departureTime: '08:00',
      arrivalTime: '13:30',
      duration: '5h 30m',
      distanceKm: 280,
      baseFare: 950,
      surgeMultiplier: 1.0,
      surgeReason: 'Standard Base Fare',
      totalSeatsCount: 36,
      active: true,
      liveStatus: 'On Time',
      delayMinutes: 0,
      liveSpeedKmph: 68,
      driverName: 'Rajesh Sharma',
      driverPhone: '+91 98765 43210',
    });
  };

  const handleSaveRoute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRoute) return;
    setRouteFormError('');

    const normalizedSrc = cleanCityName(String(editingRoute.sourceCity || ''));
    const normalizedDst = cleanCityName(String(editingRoute.destCity || ''));

    const payload = {
      id: sanitizeId(editingRoute.id || `rt-${Date.now()}`),
      busNumber: String(editingRoute.busNumber || ''),
      operatorName: String(editingRoute.operatorName || ''),
      operatorType: (editingRoute.operatorType || 'PRIVATE') as 'RTC' | 'PRIVATE' | 'EV_FLEET',
      coachName: String(editingRoute.coachName || editingRoute.operatorName || ''),
      coachClass: (editingRoute.coachClass || 'VOLVO_MULTI_AXLE_SLEEPER') as CoachClass,
      sourceCity: normalizedSrc,
      sourceState: String(editingRoute.sourceState || 'India'),
      sourceStand: String(editingRoute.sourceStand || ''),
      destCity: normalizedDst,
      destState: String(editingRoute.destState || 'India'),
      destStand: String(editingRoute.destStand || ''),
      departureTime: String(editingRoute.departureTime || '08:00'),
      arrivalTime: String(editingRoute.arrivalTime || '16:00'),
      duration: String(editingRoute.duration || '8h 00m'),
      distanceKm: Number(editingRoute.distanceKm || 300),
      baseFare: Number(editingRoute.baseFare || 500),
      surgeMultiplier: Number(editingRoute.surgeMultiplier || 1.0),
      surgeReason: String(editingRoute.surgeReason || 'Standard Base Fare'),
      totalSeatsCount: Number(editingRoute.totalSeatsCount || 36),
      active: Boolean(editingRoute.active ?? true),
      liveStatus: (editingRoute.liveStatus || 'On Time') as FirestoreRoute['liveStatus'],
      delayMinutes: Number(editingRoute.delayMinutes || 0),
      liveSpeedKmph: Number(editingRoute.liveSpeedKmph || 68),
      nextStop: String(editingRoute.nextStop || 'Expressway Toll Plaza'),
      nextStopEta: String(editingRoute.nextStopEta || '22 mins'),
      driverName: String(editingRoute.driverName || 'Assigned Captain'),
      driverPhone: String(editingRoute.driverPhone || '+91 98765 43210'),
    };

    const parsed = routeFormSchema.safeParse(payload);
    if (!parsed.success) {
      setRouteFormError(parsed.error.issues[0]?.message || 'Check route fields.');
      return;
    }

    setRouteSaving(true);
    try {
      const apiRes = await fetch('/api/routes/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!apiRes.ok) {
        const errBody = await apiRes.json().catch(() => ({}));
        setRouteFormError(errBody.error || 'Server validation failed.');
        setRouteSaving(false);
        return;
      }

      const existing = !isNewRoute ? routes.find((r) => r.id === payload.id) : undefined;
      const citiesChanged =
        !existing ||
        cleanCityName(existing.sourceCity).toLowerCase() !== normalizedSrc.toLowerCase() ||
        cleanCityName(existing.destCity).toLowerCase() !== normalizedDst.toLowerCase();

      const srcCoord = getCityCoords(normalizedSrc);
      const dstCoord = getCityCoords(normalizedDst);
      const liveCoord = interpolateLatLng(srcCoord, dstCoord, 0.35);

      const currentFare = Math.round((payload.baseFare * payload.surgeMultiplier) / 10) * 10;
      await saveRouteDoc(
        {
          ...payload,
          currentFare,
          sourceLat: citiesChanged || editingRoute.sourceLat === undefined ? srcCoord.lat : editingRoute.sourceLat,
          sourceLng: citiesChanged || editingRoute.sourceLng === undefined ? srcCoord.lng : editingRoute.sourceLng,
          destLat: citiesChanged || editingRoute.destLat === undefined ? dstCoord.lat : editingRoute.destLat,
          destLng: citiesChanged || editingRoute.destLng === undefined ? dstCoord.lng : editingRoute.destLng,
          liveLat: citiesChanged || editingRoute.liveLat === undefined ? liveCoord.lat : editingRoute.liveLat,
          liveLng: citiesChanged || editingRoute.liveLng === undefined ? liveCoord.lng : editingRoute.liveLng,
          amenities: editingRoute.amenities || ['Live GPS Tracking', 'Charging Port', 'AC'],
        },
        isNewRoute
      );
      showToast(isNewRoute ? 'Route created.' : 'Route updated.', 'success');
      setEditingRoute(null);
      await loadAllData(true);
    } catch {
      setRouteFormError('Could not save route to Firestore.');
    } finally {
      setRouteSaving(false);
    }
  };

  const handleDeleteRoute = async (routeId: string) => {
    try {
      await deleteRouteDoc(routeId);
      setRoutes((prev) => prev.filter((r) => r.id !== routeId));
      showToast('Route deleted.', 'info');
    } catch {
      showToast('Failed to delete route.', 'error');
    }
  };

  const handleBookingStatusUpdate = async (
    ticket: BookingTicket,
    status: BookingTicket['status']
  ) => {
    try {
      let refundAmount = ticket.refundAmount || 0;
      if (status === 'CANCELLED' && ticket.status !== 'CANCELLED') {
        const res = await fetch('/api/bookings/refund-quote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            departureDate: ticket.departureDate,
            departureTime: ticket.departureTime,
            totalAmountPaid: ticket.totalAmountPaid,
          }),
        });
        if (res.ok) {
          const quote = await res.json();
          refundAmount = quote.refundAmount;
        }
      }
      await updateBookingAdmin(ticket.pnr, { status, refundAmount });
      setBookings((prev) =>
        prev.map((b) => (b.pnr === ticket.pnr ? { ...b, status, refundAmount } : b))
      );
      showToast(
        status === 'CANCELLED'
          ? `Booking ${ticket.pnr} cancelled (Refund ₹${refundAmount}).`
          : `Booking ${ticket.pnr} marked ${status}.`,
        'success'
      );
    } catch {
      showToast('Failed to update booking.', 'error');
    }
  };

  const handleExportCsv = async () => {
    try {
      const rows = filteredBookings.map((b) => ({
        pnr: b.pnr,
        operatorName: b.operatorName,
        route: `${b.sourceCity} - ${b.destCity}`,
        departureDate: b.departureDate,
        seats: b.passengers.map((p) => p.seatNumber).join('; '),
        passengers: b.passengers.length,
        totalAmountPaid: b.totalAmountPaid,
        refundAmount: b.refundAmount || 0,
        status: b.status,
      }));
      const res = await fetch('/api/exports/bookings-csv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rows }),
      });
      if (!res.ok) throw new Error('Export failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'bharatbus-bookings.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('CSV ledger downloaded.', 'success');
    } catch {
      showToast('Failed to export bookings CSV.', 'error');
    }
  };

  const handleRoleToggle = async (target: UserProfile) => {
    if (target.id === currentUser.id) {
      showToast('You cannot remove your own admin role.', 'info');
      return;
    }
    const nextRole: UserRole = target.role === 'admin' ? 'user' : 'admin';
    try {
      await updateUserRole(target.id, nextRole);
      setUsers((prev) => prev.map((u) => (u.id === target.id ? { ...u, role: nextRole } : u)));
      showToast(`${target.name} is now ${nextRole}.`, 'success');
    } catch {
      showToast('Failed to update user role.', 'error');
    }
  };

  const handleSendDelayAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetRoute = routes.find((r) => r.id === delayRouteId);
    if (!targetRoute || !delayMessage.trim()) {
      showToast('Select a bus and enter an alert message.', 'error');
      return;
    }
    setSendingAlert(true);
    try {
      await createDelayAlert({
        routeId: targetRoute.id,
        busNumber: targetRoute.busNumber,
        delayMinutes,
        message: delayMessage.trim(),
        severity: delaySeverity,
      });
      setDelayMessage('');
      showToast(`Delay alert published for ${targetRoute.busNumber}.`, 'success');
      await loadAllData(true);
    } catch {
      showToast('Failed to publish delay alert.', 'error');
    } finally {
      setSendingAlert(false);
    }
  };

  const handleResolveAlert = async (alertId: string) => {
    try {
      await resolveAlertAdmin(alertId);
      setAlerts((prev) => prev.map((a) => (a.id === alertId ? { ...a, status: 'RESOLVED' } : a)));
      showToast('Alert marked resolved.', 'success');
    } catch {
      showToast('Failed to resolve alert.', 'error');
    }
  };

  const filteredRoutes = useMemo(() => {
    const q = routeSearch.trim().toLowerCase();
    if (!q) return routes;
    return routes.filter(
      (r) =>
        r.busNumber.toLowerCase().includes(q) ||
        r.operatorName.toLowerCase().includes(q) ||
        r.sourceCity.toLowerCase().includes(q) ||
        r.destCity.toLowerCase().includes(q)
    );
  }, [routes, routeSearch]);

  const filteredBookings = useMemo(() => {
    const q = bookingSearch.trim().toLowerCase();
    return bookings.filter((b) => {
      if (bookingStatusFilter !== 'ALL' && b.status !== bookingStatusFilter) return false;
      if (!q) return true;
      return (
        b.pnr.toLowerCase().includes(q) ||
        b.sourceCity.toLowerCase().includes(q) ||
        b.destCity.toLowerCase().includes(q) ||
        (b.contactEmail || '').toLowerCase().includes(q)
      );
    });
  }, [bookings, bookingSearch, bookingStatusFilter]);

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.role || 'user').toLowerCase().includes(q)
    );
  }, [users, userSearch]);

  const navItems: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'routes', label: 'Routes & Fares', icon: <Bus className="w-4 h-4" /> },
    { id: 'bookings', label: 'Bookings', icon: <CheckCircle2 className="w-4 h-4" /> },
    { id: 'users', label: 'Users & Roles', icon: <Users className="w-4 h-4" /> },
    { id: 'fleet', label: 'Live Fleet Map', icon: <MapPin className="w-4 h-4" /> },
  ];

  const tabTitle = navItems.find((n) => n.id === activeTab)?.label || 'Analytics';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar (Desktop) */}
      <aside className="hidden lg:flex lg:sticky lg:top-0 lg:h-screen w-60 shrink-0 flex-col border-r border-slate-800 bg-slate-950">
        <div className="h-16 px-5 flex items-center border-b border-slate-800">
          <span className="text-base font-bold tracking-tight text-white whitespace-nowrap">
            Bharat<span className="text-amber-500">Bus</span> Admin
          </span>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === item.id
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-3">
          <div className="text-xs text-slate-400 truncate">
            <div className="text-slate-200 font-medium truncate">{currentUser.name}</div>
            <div className="truncate">{currentUser.email}</div>
          </div>
          <button
            type="button"
            onClick={onExit}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-800 hover:border-slate-700 text-xs font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Passenger View
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-slate-950/80 flex">
          <div className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-base font-bold text-white">BharatBus Admin</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="space-y-1 flex-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium ${
                    activeTab === item.id
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
            <button
              type="button"
              onClick={onExit}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-800 text-xs font-medium text-slate-200"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Passenger View
            </button>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Breadcrumb left, 1–2 primary actions right */}
        <header className="h-16 px-4 sm:px-6 border-b border-slate-800 flex items-center justify-between gap-4 bg-slate-950">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-800 text-slate-300"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="text-sm text-slate-400 truncate whitespace-nowrap">
              Admin <span className="mx-1.5 text-slate-600">/</span>
              <span className="text-white font-semibold">{tabTitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => loadAllData(true)}
              disabled={refreshing}
              className="px-3 py-2 rounded-lg border border-slate-800 hover:border-slate-700 text-xs font-medium text-slate-300 hover:text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            {activeTab === 'routes' && (
              <button
                type="button"
                onClick={openCreateRoute}
                className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Route
              </button>
            )}
            {activeTab === 'bookings' && (
              <button
                type="button"
                onClick={handleExportCsv}
                className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-24 rounded-xl bg-slate-900 border border-slate-800 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <>
              {/* ANALYTICS TAB */}
              {activeTab === 'analytics' && (
                <div className="space-y-6">
                  {routes.length === 0 ? (
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h3 className="text-sm font-semibold text-white">No schedules in Firestore yet</h3>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Populate {STARTER_ROUTE_COUNT} intercity starter corridors across Jharkhand & India to activate live fleet tracking and booking inventory.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleSeedRoutes}
                        className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs rounded-lg flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <Database className="w-3.5 h-3.5" />
                        Seed {STARTER_ROUTE_COUNT} Starter Routes
                      </button>
                    </div>
                  ) : routes.length < STARTER_ROUTE_COUNT ? (
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h3 className="text-sm font-semibold text-white">Add Jharkhand & Pan-India starter corridors</h3>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Non-destructively sync any missing routes from the {STARTER_ROUTE_COUNT}-corridor starter fleet without touching existing schedules.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleSyncStarterRoutes}
                        className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-400 font-semibold text-xs rounded-lg flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <Database className="w-3.5 h-3.5" />
                        Add Missing Starter Routes
                      </button>
                    </div>
                  ) : null}

                  {/* KPI Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                      <div className="text-xs text-slate-400">Net Revenue</div>
                      <div className="text-2xl font-bold text-white font-mono tabular-nums mt-1">
                        ₹{analytics.totalRevenue.toLocaleString('en-IN')}
                      </div>
                      <div className="text-xs text-slate-500 mt-1 tabular-nums">
                        Refunds ₹{analytics.totalRefunds.toLocaleString('en-IN')}
                      </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                      <div className="text-xs text-slate-400">Total Bookings</div>
                      <div className="text-2xl font-bold text-white font-mono tabular-nums mt-1">
                        {analytics.totalBookings}
                      </div>
                      <div className="text-xs text-slate-500 mt-1 tabular-nums">
                        Cancellation rate {analytics.cancellationRate}%
                      </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                      <div className="text-xs text-slate-400">Seats Booked vs Capacity</div>
                      <div className="text-2xl font-bold text-white font-mono tabular-nums mt-1">
                        {analytics.avgOccupancy}%
                      </div>
                      <div className="text-xs text-slate-500 mt-1 tabular-nums">
                        {analytics.activeRoutes} schedules · {analytics.confirmedBookingsCount} active bookings
                      </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                      <div className="text-xs text-slate-400">Active Alerts</div>
                      <div className="text-2xl font-bold text-white font-mono tabular-nums mt-1">
                        {analytics.openSosCount + analytics.delayedRoutesCount}
                      </div>
                      <div className="text-xs text-slate-500 mt-1 tabular-nums">
                        {analytics.openSosCount} SOS · {analytics.delayedRoutesCount} delayed buses
                      </div>
                    </div>
                  </div>

                  {/* Charts */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="lg:col-span-7 min-w-0 bg-slate-900 border border-slate-800 rounded-xl p-5">
                      <h3 className="text-sm font-semibold text-white mb-4">Revenue by Travel Date</h3>
                      {analytics.revenueTrend.length === 0 ? (
                        <div className="h-64 flex items-center justify-center text-xs text-slate-500">
                          Confirmed bookings will populate the revenue timeline.
                        </div>
                      ) : (
                        <div className="h-64 w-full min-w-0">
                          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                            <AreaChart data={analytics.revenueTrend} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                              <XAxis dataKey="date" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                              <YAxis
                                stroke="#64748b"
                                tick={{ fill: '#94a3b8', fontSize: 11 }}
                                tickFormatter={(v) => `₹${Number(v).toLocaleString('en-IN')}`}
                                width={64}
                              />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: '#0f172a',
                                  borderColor: '#334155',
                                  borderRadius: 8,
                                  fontSize: 12,
                                }}
                                itemStyle={{ color: '#f8fafc' }}
                                labelStyle={{ color: '#cbd5e1', marginBottom: 4 }}
                                formatter={(val) => [`₹${Number(val || 0).toLocaleString('en-IN')}`, 'Revenue']}
                              />
                              <Area
                                type="monotone"
                                dataKey="revenue"
                                stroke="#f59e0b"
                                fill="#f59e0b"
                                fillOpacity={0.18}
                                strokeWidth={2}
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-5 min-w-0 bg-slate-900 border border-slate-800 rounded-xl p-5">
                      <h3 className="text-sm font-semibold text-white mb-4">Fleet by Coach Class</h3>
                      {analytics.coachSplit.length === 0 ? (
                        <div className="h-64 flex items-center justify-center text-xs text-slate-500">
                          Add or seed routes to view fleet composition.
                        </div>
                      ) : (
                        <div className="h-64 w-full min-w-0">
                          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                            <PieChart>
                              <Pie
                                data={analytics.coachSplit}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="45%"
                                innerRadius={48}
                                outerRadius={74}
                                paddingAngle={3}
                              >
                                {analytics.coachSplit.map((_entry, idx) => (
                                  <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                                ))}
                              </Pie>
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: '#0f172a',
                                  borderColor: '#334155',
                                  borderRadius: 8,
                                  fontSize: 12,
                                }}
                                itemStyle={{ color: '#f8fafc' }}
                                labelStyle={{ color: '#cbd5e1', marginBottom: 4 }}
                                formatter={(val, name) => {
                                  const num = Number(val || 0);
                                  const pct = routes.length > 0 ? Math.round((num / routes.length) * 100) : 0;
                                  return [`${num} buses (${pct}%)`, String(name)];
                                }}
                              />
                              <Legend
                                wrapperStyle={{ fontSize: 11, color: '#cbd5e1', paddingTop: 6 }}
                                iconType="circle"
                                iconSize={8}
                              />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-12 min-w-0 bg-slate-900 border border-slate-800 rounded-xl p-5">
                      <h3 className="text-sm font-semibold text-white mb-4">Top Corridors by Revenue</h3>
                      {analytics.revenueByRoute.length === 0 ? (
                        <div className="h-60 flex items-center justify-center text-xs text-slate-500">
                          No corridor revenue recorded yet.
                        </div>
                      ) : (
                        <div className="h-60 w-full min-w-0">
                          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                            <BarChart data={analytics.revenueByRoute} margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                              <XAxis
                                dataKey="route"
                                stroke="#64748b"
                                interval={0}
                                tick={{ fill: '#94a3b8', fontSize: 11 }}
                                tickFormatter={(label: string) =>
                                  label.length > 18 ? `${label.slice(0, 17)}…` : label
                                }
                              />
                              <YAxis
                                stroke="#64748b"
                                tick={{ fill: '#94a3b8', fontSize: 11 }}
                                tickFormatter={(v) => `₹${Number(v).toLocaleString('en-IN')}`}
                                width={64}
                              />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: '#0f172a',
                                  borderColor: '#334155',
                                  borderRadius: 8,
                                  fontSize: 12,
                                }}
                                itemStyle={{ color: '#f8fafc' }}
                                labelStyle={{ color: '#cbd5e1', marginBottom: 4 }}
                                formatter={(val) => [`₹${Number(val || 0).toLocaleString('en-IN')}`, 'Revenue']}
                              />
                              <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ROUTES & DYNAMIC FARES TAB */}
              {activeTab === 'routes' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="relative w-full sm:w-80">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={routeSearch}
                        onChange={(e) => setRouteSearch(e.target.value)}
                        placeholder="Filter by city, operator, or bus number..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    {routes.length === 0 ? (
                      <button
                        type="button"
                        onClick={handleSeedRoutes}
                        className="px-3.5 py-2 bg-slate-900 border border-slate-700 hover:border-amber-500 text-xs font-medium text-amber-400 rounded-lg flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <Database className="w-3.5 h-3.5" />
                        Seed {STARTER_ROUTE_COUNT} Starter Routes
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSyncStarterRoutes}
                        className="px-3.5 py-2 bg-slate-900 border border-slate-700 hover:border-amber-500 text-xs font-medium text-amber-400 rounded-lg flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <Database className="w-3.5 h-3.5" />
                        Add Missing Starter Routes
                      </button>
                    )}
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left text-xs">
                      <thead className="border-b border-slate-800 text-slate-400 font-medium">
                        <tr>
                          <th className="px-4 py-3">Bus / Operator</th>
                          <th className="px-4 py-3">Corridor</th>
                          <th className="px-4 py-3">Schedule</th>
                          <th className="px-4 py-3 text-right">Base Fare</th>
                          <th className="px-4 py-3 text-right">Surge</th>
                          <th className="px-4 py-3 text-right">Live Fare</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {filteredRoutes.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="px-4 py-10 text-center text-slate-500">
                              No routes match your filter. Add a new schedule or seed starter routes.
                            </td>
                          </tr>
                        ) : (
                          filteredRoutes.map((r) => (
                            <tr key={r.id} className="hover:bg-slate-800/40 transition-colors">
                              <td className="px-4 py-3">
                                <div className="font-medium text-white">{r.operatorName}</div>
                                <div className="text-[11px] text-slate-400 font-mono tabular-nums">
                                  {r.busNumber} · {r.totalSeatsCount} seats
                                </div>
                              </td>
                              <td className="px-4 py-3 text-slate-200">
                                {r.sourceCity} → {r.destCity}
                              </td>
                              <td className="px-4 py-3 font-mono tabular-nums text-slate-300">
                                {r.departureTime} – {r.arrivalTime}
                              </td>
                              <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-300">
                                ₹{r.baseFare}
                              </td>
                              <td className="px-4 py-3 text-right font-mono tabular-nums text-amber-400">
                                {r.surgeMultiplier.toFixed(2)}x
                              </td>
                              <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-white">
                                ₹{r.currentFare}
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className={`text-xs font-medium ${
                                    !r.active
                                      ? 'text-slate-500'
                                      : r.delayMinutes > 0
                                      ? 'text-amber-400'
                                      : 'text-emerald-400'
                                  }`}
                                >
                                  {!r.active
                                    ? 'Paused'
                                    : r.delayMinutes > 0
                                    ? `Delayed ${r.delayMinutes}m`
                                    : r.liveStatus}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsNewRoute(false);
                                    setRouteFormError('');
                                    setEditingRoute(r);
                                  }}
                                  className="p-1.5 text-slate-400 hover:text-amber-400 transition-colors"
                                  title="Edit route"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteRoute(r.id)}
                                  className="p-1.5 text-slate-400 hover:text-rose-400 transition-colors ml-1"
                                  title="Delete route"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* BOOKINGS TAB */}
              {activeTab === 'bookings' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="relative w-full sm:w-80">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={bookingSearch}
                        onChange={(e) => setBookingSearch(e.target.value)}
                        placeholder="Search PNR, city, or passenger email..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg overflow-x-auto max-w-full">
                      {['ALL', 'CONFIRMED', 'IN_TRANSIT', 'COMPLETED', 'CANCELLED'].map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setBookingStatusFilter(st)}
                          className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                            bookingStatusFilter === st
                              ? 'bg-slate-800 text-white'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {st === 'ALL' ? 'All' : st.replace('_', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left text-xs">
                      <thead className="border-b border-slate-800 text-slate-400 font-medium">
                        <tr>
                          <th className="px-4 py-3">PNR</th>
                          <th className="px-4 py-3">Route & Date</th>
                          <th className="px-4 py-3">Passenger / Contact</th>
                          <th className="px-4 py-3 text-right">Amount</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3 text-right">Manage</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {filteredBookings.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                              No bookings found for the current filters.
                            </td>
                          </tr>
                        ) : (
                          filteredBookings.map((b) => (
                            <tr key={b.pnr} className="hover:bg-slate-800/40 transition-colors">
                              <td className="px-4 py-3 font-mono tabular-nums font-semibold text-amber-400">
                                {b.pnr}
                              </td>
                              <td className="px-4 py-3">
                                <div className="text-white font-medium">
                                  {b.sourceCity} → {b.destCity}
                                </div>
                                <div className="text-[11px] text-slate-400 font-mono tabular-nums">
                                  {b.departureDate} · {b.departureTime}
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <div className="text-slate-200">
                                  {b.passengers[0]?.name || 'Passenger'}
                                  {b.passengers.length > 1 ? ` +${b.passengers.length - 1}` : ''}
                                </div>
                                <div className="text-[11px] text-slate-400 truncate max-w-[180px]">
                                  {b.contactEmail || b.contactPhone}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-right font-mono tabular-nums">
                                <div className="text-white font-semibold">₹{b.totalAmountPaid}</div>
                                {(b.refundAmount || 0) > 0 && (
                                  <div className="text-[11px] text-emerald-400">
                                    Refund ₹{b.refundAmount}
                                  </div>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className={`text-xs font-medium ${
                                    b.status === 'CONFIRMED'
                                      ? 'text-emerald-400'
                                      : b.status === 'CANCELLED'
                                      ? 'text-rose-400'
                                      : b.status === 'IN_TRANSIT'
                                      ? 'text-sky-400'
                                      : 'text-slate-300'
                                  }`}
                                >
                                  {b.status}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-right">
                                <select
                                  value={b.status}
                                  onChange={(e) =>
                                    handleBookingStatusUpdate(
                                      b,
                                      e.target.value as BookingTicket['status']
                                    )
                                  }
                                  className="bg-slate-950 border border-slate-700 rounded-md px-2 py-1 text-[11px] text-white focus:outline-none focus:border-amber-500"
                                >
                                  <option value="CONFIRMED">CONFIRMED</option>
                                  <option value="IN_TRANSIT">IN_TRANSIT</option>
                                  <option value="COMPLETED">COMPLETED</option>
                                  <option value="CANCELLED">CANCELLED</option>
                                </select>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* USERS & ROLES TAB */}
              {activeTab === 'users' && (
                <div className="space-y-4">
                  <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      placeholder="Search user name, email, or role..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left text-xs">
                      <thead className="border-b border-slate-800 text-slate-400 font-medium">
                        <tr>
                          <th className="px-4 py-3">User</th>
                          <th className="px-4 py-3">Email</th>
                          <th className="px-4 py-3">Preferred Seat</th>
                          <th className="px-4 py-3">Role</th>
                          <th className="px-4 py-3 text-right">Access Control</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {filteredUsers.map((u) => (
                          <tr key={u.id} className="hover:bg-slate-800/40 transition-colors">
                            <td className="px-4 py-3 font-medium text-white">{u.name || 'Passenger'}</td>
                            <td className="px-4 py-3 text-slate-300 font-mono text-[11px]">
                              {u.email}
                            </td>
                            <td className="px-4 py-3 text-slate-400 capitalize">
                              {(u.favouriteSeatType || 'WINDOW').replace(/_/g, ' ').toLowerCase()}
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`text-xs font-semibold ${
                                  u.role === 'admin' ? 'text-amber-400' : 'text-slate-300'
                                }`}
                              >
                                {u.role === 'admin' ? 'Admin' : 'Passenger'}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button
                                type="button"
                                disabled={u.id === currentUser.id}
                                onClick={() => handleRoleToggle(u)}
                                className="px-3 py-1 rounded-md border border-slate-700 hover:border-amber-500 text-[11px] font-medium text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                              >
                                {u.role === 'admin' ? 'Demote to User' : 'Promote to Admin'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* LIVE FLEET MAP & ALERTS TAB */}
              {activeTab === 'fleet' && (
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                  <div className="xl:col-span-8 space-y-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                      <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">Live Pan-India Fleet Map</span>
                        <span className="text-xs text-slate-400 tabular-nums">
                          {routes.length} vehicles tracked
                        </span>
                      </div>
                      <div className="h-[460px] w-full">
                        <GoogleMap
                          mapId="DEMO_MAP_ID"
                          defaultCenter={INDIA_CENTER}
                          defaultZoom={5}
                          gestureHandling="greedy"
                          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                          style={{ width: '100%', height: '100%' }}
                        >
                          {routes.map((r) => {
                            if (r.liveLat === undefined || r.liveLng === undefined) return null;
                            const isDelayed = r.delayMinutes > 0;
                            return (
                              <AdvancedMarker
                                key={r.id}
                                position={{ lat: r.liveLat, lng: r.liveLng }}
                                title={`${r.busNumber} · ${r.sourceCity} to ${r.destCity}`}
                                onClick={() => setSelectedFleetRoute(r)}
                              >
                                <Pin
                                  background={isDelayed ? '#d97706' : '#16a34a'}
                                  borderColor="#020617"
                                  glyphColor="#020617"
                                />
                              </AdvancedMarker>
                            );
                          })}

                          {selectedFleetRoute &&
                            selectedFleetRoute.liveLat !== undefined &&
                            selectedFleetRoute.liveLng !== undefined && (
                              <InfoWindow
                                position={{
                                  lat: selectedFleetRoute.liveLat,
                                  lng: selectedFleetRoute.liveLng,
                                }}
                                onCloseClick={() => setSelectedFleetRoute(null)}
                              >
                                <div className="text-slate-900 p-1 space-y-1 max-w-[220px]">
                                  <div className="text-xs font-bold">
                                    {selectedFleetRoute.busNumber}
                                  </div>
                                  <div className="text-[11px] text-slate-700">
                                    {selectedFleetRoute.sourceCity} → {selectedFleetRoute.destCity}
                                  </div>
                                  <div className="text-[11px] text-slate-600">
                                    Speed: {selectedFleetRoute.liveSpeedKmph || 0} km/h ·{' '}
                                    {selectedFleetRoute.delayMinutes > 0
                                      ? `Delayed ${selectedFleetRoute.delayMinutes}m`
                                      : 'On Time'}
                                  </div>
                                  <div className="text-[11px] text-slate-600">
                                    Captain: {selectedFleetRoute.driverName || 'Assigned'}
                                  </div>
                                </div>
                              </InfoWindow>
                            )}
                        </GoogleMap>
                      </div>
                    </div>
                  </div>

                  <div className="xl:col-span-4 space-y-4">
                    {/* Publish Delay Alert */}
                    <form
                      onSubmit={handleSendDelayAlert}
                      className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3"
                    >
                      <h3 className="text-sm font-semibold text-white">Broadcast Delay Alert</h3>

                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Route / Bus</label>
                        <select
                          value={delayRouteId}
                          onChange={(e) => setDelayRouteId(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                        >
                          {routes.map((r) => (
                            <option key={r.id} value={r.id}>
                              {r.busNumber} ({r.sourceCity} → {r.destCity})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">Delay (mins)</label>
                          <input
                            type="number"
                            min={0}
                            max={1440}
                            value={delayMinutes}
                            onChange={(e) => setDelayMinutes(Number(e.target.value))}
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white font-mono tabular-nums focus:outline-none focus:border-amber-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">Severity</label>
                          <select
                            value={delaySeverity}
                            onChange={(e) =>
                              setDelaySeverity(e.target.value as 'INFO' | 'WARNING' | 'CRITICAL')
                            }
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                          >
                            <option value="INFO">Info</option>
                            <option value="WARNING">Warning</option>
                            <option value="CRITICAL">Critical</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Passenger Message</label>
                        <textarea
                          rows={2}
                          required
                          maxLength={400}
                          value={delayMessage}
                          onChange={(e) => setDelayMessage(e.target.value)}
                          placeholder="e.g. Heavy fog near NH-48 toll plaza. Revised ETA +25 mins."
                          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={sendingAlert || routes.length === 0}
                        className="w-full py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-semibold text-xs rounded-lg flex items-center justify-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Publish Notice
                      </button>
                    </form>

                    {/* Open Alerts Feed */}
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
                      <h3 className="text-sm font-semibold text-white">SOS & Delay Alerts</h3>
                      {alerts.length === 0 ? (
                        <p className="text-xs text-slate-500 py-4 text-center">
                          No active fleet alerts or SOS pings.
                        </p>
                      ) : (
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {alerts.map((a) => (
                            <div
                              key={a.id}
                              className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5"
                            >
                              <div className="flex items-center justify-between text-xs">
                                <span
                                  className={`font-semibold flex items-center gap-1 ${
                                    a.type === 'SOS' ? 'text-rose-400' : 'text-amber-400'
                                  }`}
                                >
                                  <AlertTriangle className="w-3.5 h-3.5" />
                                  {a.type} · {a.busNumber}
                                </span>
                                <span className="text-[11px] text-slate-500">{a.status}</span>
                              </div>
                              <p className="text-xs text-slate-300 leading-relaxed">{a.message}</p>
                              {a.status === 'OPEN' && (
                                <button
                                  type="button"
                                  onClick={() => handleResolveAlert(a.id)}
                                  className="text-[11px] font-medium text-emerald-400 hover:text-emerald-300"
                                >
                                  Mark Resolved
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Add/Edit Route Modal */}
      {editingRoute && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveRoute}
            className="bg-slate-900 border border-slate-800 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-semibold text-white">
                {isNewRoute ? 'Add Bus Schedule' : 'Edit Route & Dynamic Fare'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingRoute(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {routeFormError && (
              <div className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
                {routeFormError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Operator Name</label>
                <input
                  required
                  value={editingRoute.operatorName || ''}
                  onChange={(e) => setEditingRoute({ ...editingRoute, operatorName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Bus Number</label>
                <input
                  required
                  value={editingRoute.busNumber || ''}
                  onChange={(e) => setEditingRoute({ ...editingRoute, busNumber: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-amber-500"
                />
              </div>
              <datalist id="bharatbus-city-list">
                {ALL_UNIQUE_CITIES.map((entry) => (
                  <option key={`${entry.stateCode}-${entry.city}`} value={entry.city}>
                    {entry.state}
                  </option>
                ))}
              </datalist>
              <div>
                <label className="block text-slate-400 mb-1">Origin City</label>
                <input
                  required
                  list="bharatbus-city-list"
                  value={editingRoute.sourceCity || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    const match = ALL_UNIQUE_CITIES.find(
                      (item) => item.city.toLowerCase() === val.trim().toLowerCase()
                    );
                    setEditingRoute({
                      ...editingRoute,
                      sourceCity: val,
                      ...(match ? { sourceState: match.state, sourceStand: match.stand } : {}),
                    });
                  }}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Destination City</label>
                <input
                  required
                  list="bharatbus-city-list"
                  value={editingRoute.destCity || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    const match = ALL_UNIQUE_CITIES.find(
                      (item) => item.city.toLowerCase() === val.trim().toLowerCase()
                    );
                    setEditingRoute({
                      ...editingRoute,
                      destCity: val,
                      ...(match ? { destState: match.state, destStand: match.stand } : {}),
                    });
                  }}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Origin Bus Stand</label>
                <input
                  required
                  value={editingRoute.sourceStand || ''}
                  onChange={(e) => setEditingRoute({ ...editingRoute, sourceStand: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Destination Bus Stand</label>
                <input
                  required
                  value={editingRoute.destStand || ''}
                  onChange={(e) => setEditingRoute({ ...editingRoute, destStand: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Departure (HH:MM)</label>
                <input
                  required
                  value={editingRoute.departureTime || ''}
                  onChange={(e) => setEditingRoute({ ...editingRoute, departureTime: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Arrival (HH:MM)</label>
                <input
                  required
                  value={editingRoute.arrivalTime || ''}
                  onChange={(e) => setEditingRoute({ ...editingRoute, arrivalTime: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Coach Class</label>
                <select
                  value={editingRoute.coachClass || 'VOLVO_MULTI_AXLE_SLEEPER'}
                  onChange={(e) =>
                    setEditingRoute({ ...editingRoute, coachClass: e.target.value as CoachClass })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                >
                  {COACH_CLASSES.map((c) => (
                    <option key={c} value={c}>
                      {c.replace(/_/g, ' ')}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Live Status</label>
                <select
                  value={editingRoute.liveStatus || 'On Time'}
                  onChange={(e) =>
                    setEditingRoute({
                      ...editingRoute,
                      liveStatus: e.target.value as FirestoreRoute['liveStatus'],
                    })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                >
                  {LIVE_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Base Fare (INR)</label>
                <input
                  type="number"
                  min={100}
                  max={50000}
                  value={editingRoute.baseFare ?? 950}
                  onChange={(e) =>
                    setEditingRoute({ ...editingRoute, baseFare: Number(e.target.value) })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono tabular-nums focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">
                  Surge Multiplier ({Number(editingRoute.surgeMultiplier ?? 1).toFixed(2)}x → ₹
                  {Math.round(
                    ((editingRoute.baseFare ?? 0) * (editingRoute.surgeMultiplier ?? 1)) / 10
                  ) * 10}
                  )
                </label>
                <input
                  type="range"
                  min={0.8}
                  max={2.5}
                  step={0.05}
                  value={editingRoute.surgeMultiplier ?? 1}
                  onChange={(e) =>
                    setEditingRoute({ ...editingRoute, surgeMultiplier: Number(e.target.value) })
                  }
                  className="w-full accent-amber-500 mt-2"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Total Seats</label>
                <input
                  type="number"
                  min={10}
                  max={80}
                  value={editingRoute.totalSeatsCount ?? 36}
                  onChange={(e) =>
                    setEditingRoute({ ...editingRoute, totalSeatsCount: Number(e.target.value) })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono tabular-nums focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Delay Minutes</label>
                <input
                  type="number"
                  min={0}
                  max={1440}
                  value={editingRoute.delayMinutes ?? 0}
                  onChange={(e) =>
                    setEditingRoute({ ...editingRoute, delayMinutes: Number(e.target.value) })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono tabular-nums focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={editingRoute.active ?? true}
                onChange={(e) => setEditingRoute({ ...editingRoute, active: e.target.checked })}
                className="accent-amber-500"
              />
              Schedule active for passenger booking
            </label>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditingRoute(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={routeSaving}
                className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold rounded-lg disabled:opacity-50"
              >
                {routeSaving ? 'Saving...' : 'Save Schedule'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
