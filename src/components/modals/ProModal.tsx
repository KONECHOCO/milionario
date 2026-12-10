import React, { useState } from 'react';
import { Crown, X, Ban, LifeBuoy, Layers, BarChart3, Palette, CalendarDays, Check } from 'lucide-react';
import type { Language } from '../../types';
import { PRO_TRANSLATIONS } from '../../i18n/proTranslations';
import { useMonetization, buyPro, restorePro } from '../../monetization';

interface ProModalProps {
  currentLanguage: Language;
  onClose: () => void;
  onMessage: (text: string) => void;
}

export const ProModal: React.FC<ProModalProps> = ({ currentLanguage, onClose, onMessage }) => {
  const p = PRO_TRANSLATIONS[currentLanguage];
  const { native, isPro, proPrice } = useMonetization();
  const [busy, setBusy] = useState(false);

  const benefits = [
    { icon: Ban, text: p.benefitNoAds },
    { icon: LifeBuoy, text: p.benefitLifelines },
    { icon: Layers, text: p.benefitPacks },
    { icon: CalendarDays, text: p.benefitDaily },
    { icon: BarChart3, text: p.benefitStats },
    { icon: Palette, text: p.benefitThemes },
  ];

  const handleBuy = async () => {
    setBusy(true);
    try {
      if (await buyPro()) {
        onMessage(p.thanks);
        onClose();
      }
    } catch {
      onMessage(p.error); // also when the player cancels the store sheet
    } finally {
      setBusy(false);
    }
  };

  const handleRestore = async () => {
    setBusy(true);
    try {
      const ok = await restorePro();
      onMessage(ok ? p.restored : p.nothingToRestore);
      if (ok) onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" style={{ zIndex: 2500 }}>
      <div
        className="glass-panel"
        style={{
          width: '92%',
          maxWidth: '480px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '26px 22px',
          borderRadius: '24px',
          border: '2px solid var(--gold-primary)',
          boxShadow: '0 0 50px rgba(245, 158, 11, 0.45)',
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          style={{ position: 'absolute', top: 14, right: 14, background: 'none', border: 'none', color: '#cbd5e1', cursor: 'pointer' }}
        >
          <X size={22} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '18px' }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'var(--gold-gradient)',
              margin: '0 auto 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 30px rgba(245, 158, 11, 0.7)',
            }}
          >
            <Crown size={32} color="#000" />
          </div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: '#fff', fontWeight: 900 }}>{p.proTitle}</h3>
          <p style={{ color: 'var(--gold-light)', fontSize: '0.9rem', fontWeight: 700, marginTop: 4 }}>{p.proSubtitle}</p>
        </div>

        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '22px' }}>
          {benefits.map(({ icon: Icon, text }) => (
            <li key={text} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#e2e8f0', fontSize: '0.95rem', fontWeight: 600 }}>
              <Icon size={20} color="var(--gold-primary)" style={{ flexShrink: 0 }} />
              <span>{text}</span>
            </li>
          ))}
        </ul>

        {isPro ? (
          <div style={{ textAlign: 'center', color: '#6ee7b7', fontWeight: 800, display: 'flex', gap: 8, justifyContent: 'center' }}>
            <Check size={20} /> {p.thanks}
          </div>
        ) : native ? (
          <>
            <button
              onClick={handleBuy}
              disabled={busy}
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: '16px',
                border: 'none',
                background: 'var(--gold-gradient)',
                color: '#000',
                fontWeight: 900,
                fontSize: '1.1rem',
                cursor: busy ? 'default' : 'pointer',
                opacity: busy ? 0.7 : 1,
                boxShadow: '0 8px 24px rgba(245, 158, 11, 0.5)',
              }}
            >
              {p.buy}
              {proPrice ? ` · ${proPrice}` : ''}
            </button>
            <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem', marginTop: 6 }}>{p.oneTime}</p>
            <button
              onClick={handleRestore}
              disabled={busy}
              style={{ width: '100%', marginTop: 10, padding: '10px', background: 'none', border: '1px solid #475569', borderRadius: 12, color: '#cbd5e1', fontWeight: 700, cursor: 'pointer' }}
            >
              {p.restore}
            </button>
          </>
        ) : (
          <p style={{ textAlign: 'center', color: '#cbd5e1', fontSize: '0.9rem' }}>{p.onlyInApp}</p>
        )}
      </div>
    </div>
  );
};
