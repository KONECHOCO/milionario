import React, { useState, useSyncExternalStore } from 'react';
import { Gift } from 'lucide-react';
import type { Language } from '../types';
import REFERRAL_I18N from '../i18n/referral-i18n.json';
import { showReferralField, setReferralCode, subscribeReferral, getReferralState } from '../services/referral';

type ReferralStrings = (typeof REFERRAL_I18N)['it'];

/** Optional invitation code (ambassador programme): store apps only, first 7 days, until a code is accepted. */
export const ReferralCodeForm: React.FC<{ currentLanguage: Language; onMessage: (text: string) => void }> = ({ currentLanguage, onMessage }) => {
  useSyncExternalStore(subscribeReferral, getReferralState);
  const r = (REFERRAL_I18N as Record<string, ReferralStrings>)[currentLanguage] ?? REFERRAL_I18N.en;
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!showReferralField()) return null;

  const apply = async () => {
    if (!code.trim()) return;
    setBusy(true);
    const res = await setReferralCode(code);
    setBusy(false);
    if (res === 'ok') {
      onMessage(`${r.applied} ${getReferralState().code}`);
      setError('');
    } else {
      setError(r[res as keyof ReferralStrings] ?? r.invalid);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '14px 16px', borderRadius: '16px', maxWidth: '720px', margin: '16px auto 0', textAlign: 'left' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--gold-light)', fontWeight: 800, marginBottom: 6 }}>
        <Gift size={18} /> {r.question}
      </div>
      <p style={{ color: '#94a3b8', fontSize: '0.78rem', marginBottom: 8 }}>{r.hint}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder={r.placeholder}
          aria-label={r.title}
          autoCapitalize="characters"
          style={{ flex: 1, minWidth: 0, padding: '10px 12px', borderRadius: 10, border: '1px solid #475569', background: 'rgba(15,23,42,0.8)', color: '#fff', fontWeight: 700, userSelect: 'text' }}
        />
        <button
          onClick={apply}
          disabled={busy}
          style={{ padding: '10px 16px', borderRadius: 10, border: 'none', background: 'var(--gold-gradient)', color: '#000', fontWeight: 900, cursor: 'pointer' }}
        >
          {r.apply}
        </button>
      </div>
      {error && <p style={{ color: '#fca5a5', fontSize: '0.8rem', marginTop: 6 }}>{error}</p>}
    </div>
  );
};
