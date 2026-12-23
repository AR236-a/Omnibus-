import React, { useState } from 'react';
import { AlertCircle, Check, Copy } from 'lucide-react';
import { AuthErrorDetails } from '../firebase';

interface AuthErrorNoticeProps {
  error: AuthErrorDetails;
}

export const AuthErrorNotice: React.FC<AuthErrorNoticeProps> = ({ error }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyDomain = async () => {
    if (!error.hostname) return;
    try {
      await navigator.clipboard.writeText(error.hostname);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = error.hostname;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2500);
  };

  const isWarning = error.severity === 'warning';

  return (
    <div
      role="alert"
      className={`rounded-lg border p-3 text-xs space-y-2 ${
        isWarning
          ? 'bg-amber-500/10 border-amber-500/35 text-amber-100'
          : 'bg-rose-500/10 border-rose-500/35 text-rose-100'
      }`}
    >
      <div className="flex items-start gap-2">
        <AlertCircle
          className={`w-4 h-4 shrink-0 mt-0.5 ${isWarning ? 'text-amber-400' : 'text-rose-400'}`}
        />
        <div className="space-y-1 min-w-0 flex-1">
          <div className="font-semibold text-white">{error.title}</div>
          <p className="text-slate-300 leading-relaxed">{error.message}</p>

          {error.showCopyDomain && error.hostname && (
            <div className="pt-1 flex items-center gap-2 flex-wrap">
              <code className="px-2 py-1 rounded bg-slate-950 border border-slate-700 text-[11px] font-mono text-amber-300 break-all">
                {error.hostname}
              </code>
              <button
                type="button"
                onClick={handleCopyDomain}
                className="px-2.5 py-1 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-[11px] inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy Domain
                  </>
                )}
              </button>
            </div>
          )}

          {error.code && (
            <div className="text-[10px] font-mono text-slate-400 pt-0.5">
              Code: {error.code}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
