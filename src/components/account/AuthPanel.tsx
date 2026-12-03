"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, Eye, EyeOff, LogIn, UserPlus } from "lucide-react";
import { loginSchema, registerSchema, type LoginValues, type RegisterValues } from "@/lib/schemas";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export function AuthPanel() {
  const { login, register: registerUser } = useApp();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [authError, setAuthError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("mode") === "register" || window.location.hash === "#register") {
      setMode("register");
    }
  }, []);

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: { fullName: "", email: "", phone: "", password: "", confirmPassword: "" },
  });

  function switchMode(next: "login" | "register") {
    setMode(next);
    setAuthError(null);
  }

  function onLogin(values: LoginValues) {
    const result = login(values.email, values.password);
    if (!result.ok) setAuthError(result.error);
  }

  function onRegister(values: RegisterValues) {
    const result = registerUser({
      name: values.fullName,
      email: values.email,
      phone: values.phone,
      password: values.password,
    });
    if (!result.ok) setAuthError(result.error);
  }

  return (
    <div className="h-full rounded-3xl border border-ink-900/8 bg-white p-7 shadow-[0_25px_60px_-35px_rgba(7,21,39,0.5)] sm:p-9">
      {/* Mode switch */}
      <div className="grid grid-cols-2 gap-1 rounded-2xl bg-cream-100 p-1.5">
        {(
          [
            { id: "login", label: "Sign in", icon: LogIn },
            { id: "register", label: "Create account", icon: UserPlus },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => switchMode(id)}
            aria-pressed={mode === id}
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[0.84rem] font-bold transition",
              mode === id ? "bg-ink-900 text-white shadow" : "text-ink-700/75 hover:bg-white",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </button>
        ))}
      </div>

      {authError ? (
        <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[0.82rem] font-semibold text-red-700">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {authError}
        </p>
      ) : null}

      {mode === "login" ? (
        <form onSubmit={loginForm.handleSubmit(onLogin)} className="mt-6" noValidate>
          <h2 className="font-display text-xl font-extrabold text-ink-950">Welcome back</h2>
          <p className="mt-1 text-[0.85rem] text-ink-700/70">
            Sign in to view your bookings and manage your trips.
          </p>
          <div className="mt-5 space-y-4">
            <label className="block">
              <span className="field-label">Email address</span>
              <input
                type="email"
                className="field"
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={!!loginForm.formState.errors.email}
                {...loginForm.register("email")}
              />
              {loginForm.formState.errors.email ? (
                <span className="field-error block">{loginForm.formState.errors.email.message}</span>
              ) : null}
            </label>
            <label className="block">
              <span className="field-label">Password</span>
              <span className="relative block">
                <input
                  type={showPassword ? "text" : "password"}
                  className="field pr-12"
                  placeholder="Your password"
                  autoComplete="current-password"
                  aria-invalid={!!loginForm.formState.errors.password}
                  {...loginForm.register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-700/50 transition hover:text-ink-900"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </span>
              {loginForm.formState.errors.password ? (
                <span className="field-error block">
                  {loginForm.formState.errors.password.message}
                </span>
              ) : null}
            </label>
          </div>
          <button type="submit" className="btn btn-gold mt-6 w-full">
            <LogIn className="size-4" aria-hidden />
            Sign in
          </button>
          <p className="mt-4 text-center text-[0.82rem] font-semibold text-ink-700/70">
            New here?{" "}
            <button
              type="button"
              onClick={() => switchMode("register")}
              className="font-bold text-brand-700 underline-offset-2 hover:underline"
            >
              Create an account
            </button>
          </p>
        </form>
      ) : (
        <form onSubmit={registerForm.handleSubmit(onRegister)} className="mt-6" noValidate>
          <h2 className="font-display text-xl font-extrabold text-ink-950">Create your account</h2>
          <p className="mt-1 text-[0.85rem] text-ink-700/70">
            One account for flights, tours, visas and packages.
          </p>
          <div className="mt-5 space-y-4">
            <label className="block">
              <span className="field-label">Full name</span>
              <input
                type="text"
                className="field"
                placeholder="e.g. Aisha Bello"
                autoComplete="name"
                aria-invalid={!!registerForm.formState.errors.fullName}
                {...registerForm.register("fullName")}
              />
              {registerForm.formState.errors.fullName ? (
                <span className="field-error block">
                  {registerForm.formState.errors.fullName.message}
                </span>
              ) : null}
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="field-label">Email address</span>
                <input
                  type="email"
                  className="field"
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={!!registerForm.formState.errors.email}
                  {...registerForm.register("email")}
                />
                {registerForm.formState.errors.email ? (
                  <span className="field-error block">
                    {registerForm.formState.errors.email.message}
                  </span>
                ) : null}
              </label>
              <label className="block">
                <span className="field-label">Phone number</span>
                <input
                  type="tel"
                  className="field"
                  placeholder="+234 801 234 5678"
                  autoComplete="tel"
                  aria-invalid={!!registerForm.formState.errors.phone}
                  {...registerForm.register("phone")}
                />
                {registerForm.formState.errors.phone ? (
                  <span className="field-error block">
                    {registerForm.formState.errors.phone.message}
                  </span>
                ) : null}
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="field-label">Password</span>
                <span className="relative block">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="field pr-12"
                    placeholder="6+ characters"
                    autoComplete="new-password"
                    aria-invalid={!!registerForm.formState.errors.password}
                    {...registerForm.register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-700/50 transition hover:text-ink-900"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </span>
                {registerForm.formState.errors.password ? (
                  <span className="field-error block">
                    {registerForm.formState.errors.password.message}
                  </span>
                ) : null}
              </label>
              <label className="block">
                <span className="field-label">Confirm password</span>
                <input
                  type={showPassword ? "text" : "password"}
                  className="field"
                  placeholder="Repeat password"
                  autoComplete="new-password"
                  aria-invalid={!!registerForm.formState.errors.confirmPassword}
                  {...registerForm.register("confirmPassword")}
                />
                {registerForm.formState.errors.confirmPassword ? (
                  <span className="field-error block">
                    {registerForm.formState.errors.confirmPassword.message}
                  </span>
                ) : null}
              </label>
            </div>
          </div>
          <button type="submit" className="btn btn-gold mt-6 w-full">
            <UserPlus className="size-4" aria-hidden />
            Create account
          </button>
          <p className="mt-4 text-center text-[0.82rem] font-semibold text-ink-700/70">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => switchMode("login")}
              className="font-bold text-brand-700 underline-offset-2 hover:underline"
            >
              Sign in
            </button>
          </p>
        </form>
      )}

      <p className="field-hint mt-5 text-center">
        Demo accounts live only in this browser — no data is sent to a server.
      </p>
    </div>
  );
}
