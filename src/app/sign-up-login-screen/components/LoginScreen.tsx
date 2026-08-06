'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const DEMO_ACCOUNTS = [
  { key: 'demo-admin', role: 'Admin', email: 'ravi@ravilogistics.in', password: 'InvoicePro@2026' },
  { key: 'demo-accounts', role: 'Accounts Exec', email: 'accounts@ravilogistics.in', password: 'AccExec@2026' },
];

interface FormValues {
  email: string;
  password: string;
  remember: boolean;
}

export default function LoginScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormValues>({
    defaultValues: { email: '', password: '', remember: false },
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    // Backend integration point: replace with actual auth API call
    await new Promise(r => setTimeout(r, 1200));
    const valid = DEMO_ACCOUNTS.some(a => a.email === data.email && a.password === data.password);
    if (!valid) {
      toast.error('Invalid credentials — use the demo accounts below to sign in');
      setIsLoading(false);
      return;
    }
    toast.success('Welcome back! Redirecting to workspace…');
    await new Promise(r => setTimeout(r, 600));
    router.push('/scanner-main-workspace');
    setIsLoading(false);
  };

  const fillDemo = (email: string, password: string) => {
    setValue('email', email);
    setValue('password', password);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left brand panel */}
      <div className="hidden lg:flex flex-col w-1/2 bg-card border-r border-border relative overflow-hidden invoice-grid-bg p-12">
        <div className="flex items-center gap-3">
          <AppLogo size={36} />
          <span className="text-lg font-semibold text-foreground">iloveinvoices<span className="text-primary"> pro</span></span>
        </div>

        <div className="flex-1 flex flex-col justify-center">
          {/* Decorative invoice illustration */}
          <div className="relative mx-auto w-full max-w-sm">
            {/* Mock invoice cards stacked */}
            {[
              { key: 'card-bg2', rotate: '-6deg', y: '12px', opacity: '0.25', scale: '0.94' },
              { key: 'card-bg1', rotate: '-3deg', y: '6px', opacity: '0.5', scale: '0.97' },
              { key: 'card-main', rotate: '0deg', y: '0px', opacity: '1', scale: '1' },
            ].map((card, i) => (
              <div
                key={card.key}
                className="absolute inset-0 glass-card rounded-2xl border border-border p-6"
                style={{
                  transform: `rotate(${card.rotate}) translateY(${card.y}) scale(${card.scale})`,
                  opacity: card.opacity,
                  zIndex: i,
                }}
              >
                {i === 2 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="h-2.5 w-24 rounded bg-muted-foreground/20" />
                        <div className="h-2 w-16 rounded bg-muted-foreground/10" />
                      </div>
                      <div className="px-2 py-1 rounded-lg status-approved text-xs font-semibold">Approved</div>
                    </div>
                    <div className="h-px bg-border" />
                    {[0.7, 0.5, 0.6].map((w, li) => (
                      <div key={`li-vis-${li}`} className="flex items-center gap-3">
                        <div className="h-2 rounded flex-1 bg-muted-foreground/10" style={{ maxWidth: `${w * 100}%` }} />
                        <div className="h-2 w-12 rounded bg-primary/20" />
                      </div>
                    ))}
                    <div className="h-px bg-border" />
                    <div className="flex items-center justify-between">
                      <div className="h-2 w-16 rounded bg-muted-foreground/10" />
                      <div className="h-4 w-20 rounded bg-primary/20" />
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div className="h-56" />
          </div>

          <div className="mt-8 space-y-3">
            <h2 className="text-2xl font-bold text-foreground">
              Invoice processing,<br /><span className="text-gradient-primary">finally intelligent.</span>
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Scan any invoice photo. AI extracts vendor, GSTIN, line items, and totals in seconds. Validate, approve, and export in one click.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { key: 'feat-speed', icon: 'BoltIcon', label: 'Instant OCR', value: '~3s' },
              { key: 'feat-acc', icon: 'CheckCircleIcon', label: 'Accuracy', value: '99.1%' },
              { key: 'feat-bills', icon: 'DocumentTextIcon', label: 'Bills/Month', value: '5,000+' },
            ].map(f => (
              <div key={f.key} className="glass-card rounded-xl p-3 text-center">
                <Icon name={f.icon as 'BoltIcon'} size={18} variant="outline" className="text-primary mx-auto mb-1.5" />
                <p className="text-sm font-bold text-mono text-foreground">{f.value}</p>
                <p className="text-xs text-muted-foreground">{f.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right auth panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <AppLogo size={32} />
          <span className="text-base font-semibold text-foreground">iloveinvoices<span className="text-primary"> pro</span></span>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground">
              {mode === 'login' ? 'Sign in' : 'Create account'}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {mode === 'login' ? 'Welcome back to your invoice workspace' : 'Start processing invoices in under 60 seconds'}
            </p>
          </div>

          {/* Google auth */}
          <button
            type="button"
            className="w-full btn-ghost py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-3 mb-4"
            onClick={() => toast.info('Google auth — backend integration required')}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">Company Name</label>
                <input type="text" placeholder="e.g. Ravi Logistics Pvt Ltd" className="input-field w-full px-3 py-2.5 text-sm" />
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Email Address</label>
              <input
                type="email"
                {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Enter a valid email' } })}
                placeholder="you@company.in"
                className={`input-field w-full px-3 py-2.5 text-sm ${errors.email ? 'border-danger' : ''}`}
                autoComplete="email"
              />
              {errors.email && <p className="text-xs text-danger mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
                  placeholder={mode === 'signup' ? 'Create a strong password' : 'Your password'}
                  className={`input-field w-full px-3 py-2.5 text-sm pr-10 ${errors.password ? 'border-danger' : ''}`}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <Icon name={showPassword ? 'EyeSlashIcon' : 'EyeIcon'} size={16} variant="outline" />
                </button>
              </div>
              {errors.password && <p className="text-xs text-danger mt-1">{errors.password.message}</p>}
            </div>

            {mode === 'login' && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" {...register('remember')} className="w-3.5 h-3.5 rounded accent-primary" />
                  <span className="text-xs text-muted-foreground">Remember me</span>
                </label>
                <button type="button" className="text-xs text-primary hover:text-primary/80 transition-colors">Forgot password?</button>
              </div>
            )}

            {mode === 'signup' && (
              <p className="text-xs text-muted-foreground">
                By creating an account, you agree to our{' '}
                <button type="button" className="text-primary underline">Terms of Service</button>
                {' '}and{' '}
                <button type="button" className="text-primary underline">Privacy Policy</button>.
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              style={{ minHeight: '42px' }}
            >
              {isLoading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {mode === 'login' ? 'Signing in…' : 'Creating account…'}
                </>
              ) : (
                mode === 'login' ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>

          {/* Demo accounts */}
          <div className="mt-5 rounded-xl border border-border bg-muted/30 p-3">
            <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
              <Icon name="KeyIcon" size={12} variant="outline" />
              Demo Accounts
            </p>
            <div className="space-y-1.5">
              {DEMO_ACCOUNTS.map(acc => (
                <div key={acc.key} className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-foreground">{acc.role}</span>
                    <p className="text-xs text-muted-foreground truncate">{acc.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => fillDemo(acc.email, acc.password)}
                    className="shrink-0 text-xs text-primary hover:text-primary/80 font-medium px-2 py-1 rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    Use
                  </button>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-4">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button type="button" onClick={() => setMode(m => m === 'login' ? 'signup' : 'login')} className="text-primary font-medium hover:text-primary/80 transition-colors">
              {mode === 'login' ? 'Sign up free' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}