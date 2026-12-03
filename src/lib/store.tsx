"use client";

/**
 * Client-side demo store: accounts, sessions, bookings and support messages
 * all live in localStorage. There is no backend — this is a frontend demo.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { addDaysISO, firstName, makeReference, uid } from "./format";

/* ---------------- Types ---------------- */

export type BookingType = "flight" | "tour" | "visa" | "package";
export type BookingStatus = "pending" | "confirmed" | "cancelled";

export type Booking = {
  id: string;
  type: BookingType;
  title: string;
  subtitle: string;
  travelDate: string;
  travellers: number;
  amount: number;
  status: BookingStatus;
  createdAt: string;
  customer: { name: string; email: string; phone: string };
  details: { label: string; value: string }[];
  notes?: string;
};

export type NewBooking = Omit<Booking, "id" | "createdAt" | "status"> & {
  status?: BookingStatus;
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  /** Plain text on purpose — demo only, never do this in production. */
  password: string;
  createdAt: string;
};

export type SupportMessage = {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
};

type ToastTone = "success" | "error" | "info";
type Toast = { id: string; tone: ToastTone; title: string; message?: string };

type AuthResult = { ok: true } | { ok: false; error: string };

type AppState = {
  hydrated: boolean;
  user: User | null;
  login: (email: string, password: string) => AuthResult;
  register: (input: { name: string; email: string; phone: string; password: string }) => AuthResult;
  loginDemo: () => void;
  logout: () => void;
  updateProfile: (input: { name: string; phone: string }) => void;
  bookings: Booking[];
  addBooking: (input: NewBooking) => Booking;
  cancelBooking: (id: string) => void;
  sendMessage: (input: Omit<SupportMessage, "id" | "createdAt">) => void;
  notify: (tone: ToastTone, title: string, message?: string) => void;
};

const AppContext = createContext<AppState | null>(null);

export const bookingTypeLabels: Record<BookingType, string> = {
  flight: "Flight",
  tour: "Tour",
  visa: "Visa",
  package: "Package",
};

export const DEMO_EMAIL = "demo@wtmtravels.com";
export const DEMO_PASSWORD = "demo1234";

/* ---------------- Storage helpers ---------------- */

const KEYS = {
  users: "wtm.users.v1",
  session: "wtm.session.v1",
  bookings: "wtm.bookings.v1",
  messages: "wtm.messages.v1",
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or unavailable — demo keeps working in memory */
  }
}

/* ---------------- Demo seed data ---------------- */

function demoBookings(): Booking[] {
  const customer = { name: "Demo Traveller", email: DEMO_EMAIL, phone: "+234 801 234 5678" };
  const now = new Date().toISOString();
  return [
    {
      id: makeReference(),
      type: "flight",
      title: "Lagos → Dubai · Round trip",
      subtitle: "Emirates EK784 · Economy · 2 travellers",
      travelDate: addDaysISO(24),
      travellers: 2,
      amount: 1_700_000,
      status: "confirmed",
      createdAt: now,
      customer,
      details: [
        { label: "Route", value: "Lagos (LOS) → Dubai (DXB)" },
        { label: "Airline", value: "Emirates · EK784" },
        { label: "Cabin", value: "Economy" },
        { label: "Return", value: addDaysISO(31) },
      ],
    },
    {
      id: makeReference(),
      type: "visa",
      title: "United Arab Emirates · Tourist visa",
      subtitle: "2 applicants · Tourist",
      travelDate: addDaysISO(24),
      travellers: 2,
      amount: 170_000,
      status: "pending",
      createdAt: now,
      customer,
      details: [
        { label: "Country", value: "United Arab Emirates" },
        { label: "Visa type", value: "Tourist" },
        { label: "Nationality", value: "Nigerian" },
        { label: "Service fee", value: "₦85,000 × 2 applicants" },
      ],
      notes: "Embassy fees quoted separately before submission.",
    },
    {
      id: makeReference(),
      type: "tour",
      title: "Zanzibar Beach Retreat · 5 days",
      subtitle: "2 travellers · Standard",
      travelDate: addDaysISO(-12),
      travellers: 2,
      amount: 1_780_000,
      status: "cancelled",
      createdAt: now,
      customer,
      details: [
        { label: "Tour", value: "Zanzibar Beach Retreat" },
        { label: "Duration", value: "5 days" },
        { label: "Highlights", value: "Stone Town · Spice farm · Sunset dhow cruise" },
      ],
    },
  ];
}

/* ---------------- Provider ---------------- */

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    setUsers(read<User[]>(KEYS.users, []));
    setSessionId(read<string | null>(KEYS.session, null));
    setBookings(read<Booking[]>(KEYS.bookings, []));
    setMessages(read<SupportMessage[]>(KEYS.messages, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) write(KEYS.users, users);
  }, [users, hydrated]);
  useEffect(() => {
    if (hydrated) write(KEYS.session, sessionId);
  }, [sessionId, hydrated]);
  useEffect(() => {
    if (hydrated) write(KEYS.bookings, bookings);
  }, [bookings, hydrated]);
  useEffect(() => {
    if (hydrated) write(KEYS.messages, messages);
  }, [messages, hydrated]);

  const user = useMemo(
    () => users.find((u) => u.id === sessionId) ?? null,
    [users, sessionId],
  );

  const notify = useCallback((tone: ToastTone, title: string, message?: string) => {
    const id = uid();
    setToasts((prev) => [...prev.slice(-3), { id, tone, title, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4600);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const login = useCallback(
    (email: string, password: string): AuthResult => {
      const match = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (!match || match.password !== password) {
        return { ok: false, error: "Invalid email or password. Try again." };
      }
      setSessionId(match.id);
      notify("success", `Welcome back, ${firstName(match.name)}!`);
      return { ok: true };
    },
    [users, notify],
  );

  const register = useCallback(
    (input: { name: string; email: string; phone: string; password: string }): AuthResult => {
      const exists = users.some(
        (u) => u.email.toLowerCase() === input.email.trim().toLowerCase(),
      );
      if (exists) {
        return { ok: false, error: "An account with this email already exists. Sign in instead." };
      }
      const newUser: User = {
        id: uid(),
        name: input.name.trim(),
        email: input.email.trim().toLowerCase(),
        phone: input.phone.trim(),
        password: input.password,
        createdAt: new Date().toISOString(),
      };
      setUsers((prev) => [...prev, newUser]);
      setSessionId(newUser.id);
      notify("success", `Welcome aboard, ${firstName(newUser.name)}!`, "Your account is ready.");
      return { ok: true };
    },
    [users, notify],
  );

  const loginDemo = useCallback(() => {
    let demo = users.find((u) => u.email === DEMO_EMAIL);
    if (!demo) {
      demo = {
        id: uid(),
        name: "Demo Traveller",
        email: DEMO_EMAIL,
        phone: "+234 801 234 5678",
        password: DEMO_PASSWORD,
        createdAt: new Date().toISOString(),
      };
      setUsers((prev) => [...prev, demo as User]);
    }
    const hasDemoBookings = bookings.some((b) => b.customer.email === DEMO_EMAIL);
    if (!hasDemoBookings) {
      setBookings((prev) => [...demoBookings(), ...prev]);
    }
    setSessionId(demo.id);
    notify("success", "Demo account ready", "Sample bookings have been added for you.");
  }, [users, bookings, notify]);

  const logout = useCallback(() => {
    setSessionId(null);
    notify("info", "Signed out", "See you on your next journey.");
  }, [notify]);

  const updateProfile = useCallback(
    (input: { name: string; phone: string }) => {
      if (!sessionId) return;
      setUsers((prev) =>
        prev.map((u) =>
          u.id === sessionId ? { ...u, name: input.name.trim(), phone: input.phone.trim() } : u,
        ),
      );
      notify("success", "Profile updated");
    },
    [sessionId, notify],
  );

  const addBooking = useCallback(
    (input: NewBooking): Booking => {
      const booking: Booking = {
        ...input,
        id: makeReference(bookings.map((b) => b.id)),
        status: input.status ?? "pending",
        createdAt: new Date().toISOString(),
      };
      setBookings((prev) => [booking, ...prev]);
      return booking;
    },
    [bookings],
  );

  const cancelBooking = useCallback(
    (id: string) => {
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: "cancelled" as const } : b)),
      );
      notify("info", "Booking cancelled", `Reference ${id} was cancelled.`);
    },
    [notify],
  );

  const sendMessage = useCallback(
    (input: Omit<SupportMessage, "id" | "createdAt">) => {
      setMessages((prev) => [
        { ...input, id: uid(), createdAt: new Date().toISOString() },
        ...prev,
      ]);
    },
    [],
  );

  const value = useMemo<AppState>(
    () => ({
      hydrated,
      user,
      login,
      register,
      loginDemo,
      logout,
      updateProfile,
      bookings,
      addBooking,
      cancelBooking,
      sendMessage,
      notify,
    }),
    [
      hydrated,
      user,
      login,
      register,
      loginDemo,
      logout,
      updateProfile,
      bookings,
      addBooking,
      cancelBooking,
      sendMessage,
      notify,
    ],
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}

/* ---------------- Toasts ---------------- */

const toastMeta: Record<ToastTone, { icon: typeof Info; bar: string; iconColor: string }> = {
  success: { icon: CheckCircle2, bar: "border-l-emerald-500", iconColor: "text-emerald-600" },
  error: { icon: AlertTriangle, bar: "border-l-red-500", iconColor: "text-red-600" },
  info: { icon: Info, bar: "border-l-brand-500", iconColor: "text-brand-600" },
};

function ToastViewport({
  toasts,
  onDismiss,
}: {
  toasts: Toast[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;
  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-[120] flex w-[min(92vw,26rem)] -translate-x-1/2 flex-col gap-2"
    >
      {toasts.map((toast) => {
        const meta = toastMeta[toast.tone];
        const Icon = meta.icon;
        return (
          <div
            key={toast.id}
            className={`toast-card flex items-start gap-3 rounded-2xl border border-ink-900/10 border-l-4 bg-white p-4 shadow-[0_18px_45px_-18px_rgba(7,21,39,0.45)] ${meta.bar}`}
          >
            <Icon className={`mt-0.5 size-5 shrink-0 ${meta.iconColor}`} aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-ink-950">{toast.title}</p>
              {toast.message ? (
                <p className="mt-0.5 text-[0.8rem] leading-snug text-ink-700/75">{toast.message}</p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-full p-1 text-ink-700/50 transition hover:bg-ink-900/5 hover:text-ink-900"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
        );
      })}
    </div>
  );
}
