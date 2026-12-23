import React, { useState } from 'react';
import { Bus, ArrowRight, ShieldCheck, Loader2 } from 'lucide-react';
import { AuthErrorDetails, getAuthErrorDetails, signInWithGoogle } from '../firebase';
import { ensureUserProfile } from '../services/firestoreService';
import { DEFAULT_USER } from '../utils/storage';
import { UserProfile } from '../types';
import { AuthErrorNotice } from './AuthErrorNotice';

interface LoginScreenProps {
  onLoginSuccess: (profile: UserProfile) => void;
  onContinueAsGuest: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLoginSuccess,
  onContinueAsGuest,
}) => {
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<AuthErrorDetails | null>(null);

  const handleGoogleSignIn = async () => {
    if (loading) return;
    setAuthError(null);
    setLoading(true);
    try {
      const cred = await signInWithGoogle();
      try {
        const profile = await ensureUserProfile(cred.user);
        onLoginSuccess(profile);
      } catch {
        // Auth succeeded; keep the user signed in with their Google identity even if Firestore sync is temporarily unavailable.
        onLoginSuccess({
          ...DEFAULT_USER,
          id: cred.user.uid,
          name: cred.user.displayName || cred.user.email?.split('@')[0] || 'Passenger',
          email: cred.user.email || '',
          phone: cred.user.phoneNumber || '',
          avatarUrl: cred.user.photoURL || '',
          avatarSeed: cred.user.displayName || 'Passenger',
          isLoggedIn: true,
          isGuest: false,
          role: 'user',
        });
      }
    } catch (err) {
      setAuthError(getAuthErrorDetails(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-500 text-slate-950">
            <Bus className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Bharat<span className="text-amber-500">Bus</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Pan-India Booking · Live Google Maps · Fleet Control
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-300 text-center leading-relaxed">
          Sign in with your Google account to save favourite sleeper seats, sync boarding passes across devices, and track buses live on Google Maps.
        </p>

        {authError && <AuthErrorNotice error={authError} />}

        <div className="space-y-3">
          <button
            type="button"
            disabled={loading}
            onClick={handleGoogleSignIn}
            className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
                  />
                </svg>
                Continue with Google
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onContinueAsGuest}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            Browse Routes as Guest
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="pt-4 border-t border-slate-800 flex items-center justify-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Secured by Firebase Authentication & Cloud Firestore</span>
        </div>
      </div>
    </div>
  );
};
