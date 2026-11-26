'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import logoImage from '@/public/logo.png';
import { getSupabaseClient } from '@/lib/supabase';

type Status = 'loading' | 'success' | 'expired' | 'invalid' | 'already_verified';

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-8">
        <span className="w-10 h-10 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin inline-block" />
      </div>
    }>
      <VerifyEmailContent />
    </Suspense>
  );
}

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const router       = useRouter();
  const errorCode    = searchParams.get('error_code');
  const expiredLink = errorCode === 'otp_expired';

  const [status, setStatus]   = useState<Status>('loading');
  const [message, setMessage] = useState('');

  // Resend state (for expired tokens)
  const [email, setEmail]           = useState('');
  const [resendState, setResendState] = useState<'idle' | 'sending' | 'sent'>('idle');

  useEffect(() => {
    let active = true;
    if (expiredLink) return () => { active = false; };

    void (async () => {
      const { data, error } = await getSupabaseClient().auth.getUser();
      if (!active) return;
      if (error) {
        setStatus('invalid');
        setMessage(error.message || 'This verification link is invalid.');
      } else if (data.user?.email_confirmed_at) {
        setStatus('success');
      } else {
        setStatus('invalid');
        setMessage('This verification link is invalid or has expired.');
      }
    })();

    return () => { active = false; };
  }, [expiredLink]);

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault();
    setResendState('sending');
    try {
      const { error } = await getSupabaseClient().auth.resend({ type: 'signup', email });
      if (error) throw error;
      setResendState('sent');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to resend the confirmation email.');
      setResendState('idle');
    }
  };

  // ─── Redirect to login after success ────────────────────────────────────────
  useEffect(() => {
    if (!expiredLink && status === 'success') {
      const t = setTimeout(() => router.replace('/login'), 3500);
      return () => clearTimeout(t);
    }
  }, [expiredLink, status, router]);

  const currentStatus: Status = expiredLink ? 'expired' : status;

  // ─── Loading ─────────────────────────────────────────────────────────────────
  if (currentStatus === 'loading') {
    return (
      <VerificationCard>
        <div className="flex justify-center mb-4">
          <span className="w-10 h-10 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin inline-block" />
        </div>
        <p className="text-slate-500 text-sm">Verifying your email…</p>
      </VerificationCard>
    );
  }

  // ─── Success ──────────────────────────────────────────────────────────────────
  if (currentStatus === 'success') {
    return (
      <VerificationCard>
        <div className="flex justify-center mb-4">
          <span className="w-14 h-14 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center text-green-500 text-2xl">
            ✓
          </span>
        </div>
        <h1 className="text-[22px] font-bold text-slate-900 mb-2">Email verified!</h1>
        <p className="text-slate-500 text-sm mb-6 leading-relaxed">
          Your account is now active. Redirecting you to the login page…
        </p>
        <Link
          href="/login"
          className="inline-block w-full py-2.5 rounded-lg bg-[#0066cc] hover:bg-[#0052a3] text-white text-sm font-semibold transition-colors"
        >
          Go to Login
        </Link>
      </VerificationCard>
    );
  }

  // ─── Already verified ─────────────────────────────────────────────────────────
  if (currentStatus === 'already_verified') {
    return (
      <VerificationCard>
        <div className="flex justify-center mb-4">
          <span className="w-14 h-14 rounded-full bg-blue-50 border-2 border-blue-200 flex items-center justify-center text-blue-500 text-2xl">
            ✓
          </span>
        </div>
        <h1 className="text-[22px] font-bold text-slate-900 mb-2">Already verified</h1>
        <p className="text-slate-500 text-sm mb-6">Your email is already confirmed — you&apos;re good to go.</p>
        <Link
          href="/login"
          className="inline-block w-full py-2.5 rounded-lg bg-[#0066cc] hover:bg-[#0052a3] text-white text-sm font-semibold transition-colors"
        >
          Go to Login
        </Link>
      </VerificationCard>
    );
  }

  // ─── Expired token ────────────────────────────────────────────────────────────
  if (currentStatus === 'expired') {
    return (
      <VerificationCard>
        <div className="flex justify-center mb-4">
          <span className="w-14 h-14 rounded-full bg-amber-50 border-2 border-amber-200 flex items-center justify-center text-amber-500 text-2xl">
            ⏱
          </span>
        </div>
        <h1 className="text-[22px] font-bold text-slate-900 mb-2">Link expired</h1>
        <p className="text-slate-500 text-sm mb-6 leading-relaxed">
          Your verification link has expired (links are valid for 24 hours). Enter your email below to
          receive a fresh one.
        </p>

        {resendState === 'sent' ? (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm font-medium px-4 py-3 rounded-lg">
            ✓ New verification email sent — check your inbox!
          </div>
        ) : (
          <form onSubmit={handleResend} className="text-left">
            <label className="block text-[13px] font-semibold text-slate-500 tracking-wide mb-1.5">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border-[1.5px] border-slate-200 bg-slate-50 text-sm text-slate-900 outline-none transition-all focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:bg-white mb-3"
            />
            <button
              type="submit"
              disabled={resendState === 'sending'}
              className="w-full py-2.5 rounded-lg bg-[#0066cc] hover:bg-[#0052a3] text-white text-sm font-semibold transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {resendState === 'sending' ? 'Sending…' : 'Resend verification email'}
            </button>
          </form>
        )}
      </VerificationCard>
    );
  }

  // ─── Invalid token ────────────────────────────────────────────────────────────
  return (
    <VerificationCard>
      <div className="flex justify-center mb-4">
        <span className="w-14 h-14 rounded-full bg-red-50 border-2 border-red-200 flex items-center justify-center text-red-500 text-2xl">
          ✕
        </span>
      </div>
      <h1 className="text-[22px] font-bold text-slate-900 mb-2">Invalid link</h1>
      <p className="text-slate-500 text-sm mb-6 leading-relaxed">
        {message || 'This verification link is invalid or has already been used.'}
      </p>
      <Link
        href="/login"
        className="inline-block w-full py-2.5 rounded-lg bg-[#0066cc] hover:bg-[#0052a3] text-white text-sm font-semibold transition-colors"
      >
        Back to Login
      </Link>
    </VerificationCard>
  );
}

function VerificationCard({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-8"
      style={{ fontFamily: "'Inter','Segoe UI',system-ui,sans-serif" }}
    >
      <div className="w-full max-w-[440px] bg-white rounded-2xl border border-slate-200 shadow-md px-10 py-10 text-center">
        <div className="flex justify-center mb-5">
          <img src={logoImage.src} alt="TechTics Logo" className="w-[52px] h-[52px] object-contain" />
        </div>
        {children}
      </div>
    </div>
  );
}