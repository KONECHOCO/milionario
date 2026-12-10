import React from 'react';
import { Trophy, Award, Gamepad2, X, Lock, Crown } from 'lucide-react';
import { PRO_TRANSLATIONS } from '../../i18n/proTranslations';
import { categoryLabel } from '../../data/questions';
import type { Language, PlayerStats } from '../../types';
import { UI_TRANSLATIONS } from '../../i18n/translations';

interface StatsModalProps {
  stats: PlayerStats;
  currentLanguage: Language;
  onClose: () => void;
  isPro?: boolean;
  onOpenPro?: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({
  stats,
  currentLanguage,
  onClose,
  isPro = false,
  onOpenPro
}) => {
  const t = UI_TRANSLATIONS[currentLanguage];
  const p = PRO_TRANSLATIONS[currentLanguage];
  const categories = Object.entries(stats.categories ?? {})
    .filter(([, [answered]]) => answered > 0)
    .sort((a, b) => b[1][0] - a[1][0]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="modal-backdrop">
      <div 
        className="glass-panel"
        style={{
          width: '90%',
          maxWidth: '560px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '28px',
          borderRadius: '24px',
          border: '2px solid var(--gold-primary)',
          boxShadow: '0 0 40px rgba(245, 158, 11, 0.4)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Trophy size={26} color="var(--gold-primary)" />
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', color: '#fff' }}>
              {t.statsTitle}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
            <X size={22} />
          </button>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginBottom: '24px' }}>
          <div style={{ background: 'rgba(15, 23, 42, 0.8)', padding: '16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '0.8rem', fontWeight: 600 }}>
              <Gamepad2 size={16} />
              <span>{t.gamesPlayed}</span>
            </div>
            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', marginTop: '4px' }}>
              {stats.gamesPlayed}
            </p>
          </div>

          <div style={{ background: 'rgba(15, 23, 42, 0.8)', padding: '16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-primary)', fontSize: '0.8rem', fontWeight: 600 }}>
              <Award size={16} />
              <span>{t.totalWinnings}</span>
            </div>
            <p style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--gold-light)', marginTop: '4px' }}>
              {formatCurrency(stats.totalWinnings)}
            </p>
          </div>
        </div>

        {/* Level & Wins Detail */}
        <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '16px', borderRadius: '14px', border: '1px solid #1e293b' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #334155' }}>
            <span style={{ color: '#cbd5e1' }}>{t.highestLevel}</span>
            <strong style={{ color: 'var(--cyan-accent)' }}>Level {stats.highestLadderLevel}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #334155' }}>
            <span style={{ color: '#cbd5e1' }}>{t.classicWinsLabel}</span>
            <strong style={{ color: '#10b981' }}>{stats.classicWins}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
            <span style={{ color: '#cbd5e1' }}>{t.superWinsLabel}</span>
            <strong style={{ color: 'var(--gold-primary)' }}>{stats.superWins}</strong>
          </div>
          {isPro && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid #334155' }}>
              <span style={{ color: '#cbd5e1' }}>{p.marathonBest}</span>
              <strong style={{ color: 'var(--gold-light)' }}>{stats.marathonBest ?? 0}/30</strong>
            </div>
          )}
        </div>

        {/* Pro: accuracy by category */}
        <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '16px', borderRadius: '14px', border: '1px solid #1e293b', marginTop: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#fff', fontWeight: 800, marginBottom: 10 }}>
            {isPro ? <Crown size={16} color="var(--gold-primary)" /> : <Lock size={16} color="var(--gold-primary)" />} {p.categoryStats}
          </div>
          {isPro ? (
            categories.length === 0 ? (
              <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>—</p>
            ) : (
              categories.map(([cat, [answered, correct]]) => {
                const pct = Math.round((correct / answered) * 100);
                return (
                  <div key={cat} style={{ marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#cbd5e1' }}>
                      <span>{categoryLabel(cat, currentLanguage)}</span>
                      <span>{correct}/{answered} · {pct}%</span>
                    </div>
                    <div style={{ height: 6, background: '#1e293b', borderRadius: 3, marginTop: 3 }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: 'var(--gold-gradient)', borderRadius: 3 }} />
                    </div>
                  </div>
                );
              })
            )
          ) : (
            <button
              onClick={onOpenPro}
              style={{ background: 'none', border: '1px dashed var(--gold-primary)', color: 'var(--gold-light)', borderRadius: 10, padding: '10px', width: '100%', fontWeight: 700, cursor: 'pointer' }}
            >
              {p.categoryStatsLocked}
            </button>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '24px' }}>
          <button
            onClick={onClose}
            style={{
              background: 'var(--gold-gradient)',
              border: 'none',
              color: '#000',
              padding: '10px 32px',
              borderRadius: '20px',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};
