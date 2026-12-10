import React from 'react';
import { Settings, X, Lock, Crown, ShieldCheck, RotateCcw } from 'lucide-react';
import type { Language } from '../../types';
import { PRO_TRANSLATIONS } from '../../i18n/proTranslations';
import { THEME_IDS, themeSwatch, type ThemeId } from '../../theme';
import { useMonetization, restorePro, showPrivacyOptions } from '../../monetization';
import { ReferralCodeForm } from '../ReferralCodeForm';

interface SettingsModalProps {
  currentLanguage: Language;
  theme: ThemeId;
  onThemeChange: (id: ThemeId) => void;
  onOpenPro: () => void;
  onMessage: (text: string) => void;
  onClose: () => void;
}

const THEME_LABEL: Record<ThemeId, 'themeGold' | 'themeEmerald' | 'themeRuby' | 'themeSapphire'> = {
  gold: 'themeGold',
  emerald: 'themeEmerald',
  ruby: 'themeRuby',
  sapphire: 'themeSapphire',
};

export const SettingsModal: React.FC<SettingsModalProps> = ({ currentLanguage, theme, onThemeChange, onOpenPro, onMessage, onClose }) => {
  const p = PRO_TRANSLATIONS[currentLanguage];
  const { native, isPro } = useMonetization();

  const rowButton: React.CSSProperties = {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '12px 14px',
    borderRadius: 12,
    border: '1px solid #334155',
    background: 'rgba(15,23,42,0.6)',
    color: '#e2e8f0',
    fontWeight: 700,
    cursor: 'pointer',
    marginTop: 10,
  };

  return (
    <div className="modal-backdrop" style={{ zIndex: 2400 }}>
      <div
        className="glass-panel"
        style={{ width: '92%', maxWidth: '480px', maxHeight: '90vh', overflowY: 'auto', padding: '24px 20px', borderRadius: '24px', border: '2px solid var(--gold-primary)', position: 'relative' }}
      >
        <button onClick={onClose} aria-label="Close" style={{ position: 'absolute', top: 14, right: 14, background: 'none', border: 'none', color: '#cbd5e1', cursor: 'pointer' }}>
          <X size={22} />
        </button>
        <h3 style={{ fontFamily: 'var(--font-heading)', color: '#fff', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <Settings size={22} color="var(--gold-primary)" /> {p.settingsTitle}
        </h3>

        <div style={{ color: '#cbd5e1', fontWeight: 800, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
          {p.themesTitle} {!isPro && <span style={{ fontSize: '0.75rem', color: 'var(--gold-light)', display: 'inline-flex', gap: 4, alignItems: 'center' }}><Lock size={12} /> {p.locked}</span>}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {THEME_IDS.map((id) => {
            const active = (isPro ? theme : 'gold') === id;
            return (
              <button
                key={id}
                onClick={() => (isPro || id === 'gold' ? onThemeChange(id) : onOpenPro())}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e2e8f0', fontSize: '0.75rem', fontWeight: 700 }}
              >
                <div
                  style={{
                    height: 44,
                    borderRadius: 12,
                    background: themeSwatch(id),
                    border: active ? '3px solid #fff' : '3px solid transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 4,
                  }}
                >
                  {!isPro && id !== 'gold' && <Lock size={16} color="#000" />}
                </div>
                {p[THEME_LABEL[id]]}
              </button>
            );
          })}
        </div>

        {!isPro && (
          <button onClick={onOpenPro} style={{ ...rowButton, background: 'var(--gold-gradient)', color: '#000', border: 'none', marginTop: 18 }}>
            <Crown size={18} /> {p.getPro}
          </button>
        )}
        {native && (
          <>
            <button
              style={rowButton}
              onClick={async () => onMessage((await restorePro()) ? p.restored : p.nothingToRestore)}
            >
              <RotateCcw size={18} /> {p.restore}
            </button>
            <button style={rowButton} onClick={() => showPrivacyOptions()}>
              <ShieldCheck size={18} /> {p.privacyOptions}
            </button>
          </>
        )}
        <ReferralCodeForm currentLanguage={currentLanguage} onMessage={onMessage} />
      </div>
    </div>
  );
};
