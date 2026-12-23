import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export const MapsQuotaBanner: React.FC = () => {
  const [quotaHit, setQuotaHit] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaHit(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  if (!quotaHit || dismissed) return null;

  return (
    <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm flex items-center justify-center gap-3">
      <span>
        Google Maps Platform quota reached. If you are the app owner, visit{' '}
        <a
          href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-amber-950 hover:text-amber-800"
        >
          maps developer site
        </a>{' '}
        for instructions to update your account.
      </span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss banner"
        className="text-amber-900 hover:text-amber-950 shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
