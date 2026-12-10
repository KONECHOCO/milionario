import React from 'react';
import { Users, PhoneCall, RefreshCw, Tv, Crown } from 'lucide-react';
import type { Lifelines as LifelinesType, Language } from '../types';
import { UI_TRANSLATIONS } from '../i18n/translations';

interface LifelinesProps {
  lifelines: LifelinesType;
  currentLanguage: Language;
  onUseFiftyFifty: () => void;
  onUseAudience: () => void;
  onUseExpert: () => void;
  onUseSwap: () => void;
  onWatchAdExtraLifeline: () => void;
  disabled: boolean;
  /** Pro: the extra lifeline needs no video */
  isPro?: boolean;
  extraTitle?: string;
}

export const Lifelines: React.FC<LifelinesProps> = ({
  lifelines,
  currentLanguage,
  onUseFiftyFifty,
  onUseAudience,
  onUseExpert,
  onUseSwap,
  onWatchAdExtraLifeline,
  disabled,
  isPro = false,
  extraTitle
}) => {
  const t = UI_TRANSLATIONS[currentLanguage];

  return (
    <div 
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        flexWrap: 'wrap',
        margin: '12px 0'
      }}
    >
      {/* 50:50 Lifeline */}
      <button
        onClick={onUseFiftyFifty}
        disabled={disabled || lifelines.fiftyFifty.used}
        className="lifeline-btn"
        title={t.lifelinesFifty}
      >
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '0.95rem' }}>
          50:50
        </span>
      </button>

      {/* Ask Audience Lifeline */}
      <button
        onClick={onUseAudience}
        disabled={disabled || lifelines.audience.used}
        className="lifeline-btn"
        title={t.lifelinesAudience}
      >
        <Users size={22} />
      </button>

      {/* Phone AI Expert Lifeline */}
      <button
        onClick={onUseExpert}
        disabled={disabled || lifelines.expert.used}
        className="lifeline-btn"
        title={t.lifelinesExpert}
      >
        <PhoneCall size={22} />
      </button>

      {/* Swap Question Lifeline */}
      <button
        onClick={onUseSwap}
        disabled={disabled || lifelines.swap.used}
        className="lifeline-btn"
        title={t.lifelinesSwap}
      >
        <RefreshCw size={22} />
      </button>

      {/* Extra 50:50: rewarded video, or free with Pro */}
      <button
        onClick={onWatchAdExtraLifeline}
        disabled={disabled || lifelines.rewardedExtra.used}
        className="lifeline-btn"
        title={extraTitle ?? t.watchAdExtraLifeline}
        aria-label={extraTitle ?? t.watchAdExtraLifeline}
        style={isPro ? {
          background: 'var(--gold-gradient)',
          borderColor: 'var(--gold-light)',
          color: '#000'
        } : {
          background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
          borderColor: '#34d399',
          color: '#ffffff'
        }}
      >
        {isPro ? <Crown size={22} /> : <Tv size={22} />}
      </button>
    </div>
  );
};
