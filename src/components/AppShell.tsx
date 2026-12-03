import React from 'react';
import { BRAND_LOGO_URL } from '../data/catalog';
import { I18N } from '../data/i18n';
import { ActiveView, Language } from '../types';
import { ResilientImage } from './ResilientImage';

interface AppShellProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  toastMessage: string | null;
  children: React.ReactNode;
}

export function AppShell({
  activeView,
  onNavigate,
  lang,
  onChangeLang,
  toastMessage,
  children,
}: AppShellProps) {
  const t = I18N[lang];

  const pageMeta: Record<ActiveView, { title: string; subtitle: string }> = {
    orders: { title: t.ordersPageTitle, subtitle: t.ordersPageSubtitle },
    ledger: { title: t.ledgerPageTitle, subtitle: t.ledgerPageSubtitle },
    quotation: { title: t.quotePageTitle, subtitle: t.quotePageSubtitle },
  };

  const navItems: { id: ActiveView; label: string; shortLabel: string; icon: string }[] = [
    { id: 'ledger', label: t.navLedger, shortLabel: t.navLedger, icon: 'account_balance_wallet' },
    { id: 'orders', label: t.navOrders, shortLabel: t.navOrders, icon: 'shopping_bag' },
    { id: 'quotation', label: t.navQuotation, shortLabel: t.navQuotationShort, icon: 'request_quote' },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface">
      {/* Shared Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between bg-light-surface-container-lowest border-r border-light-outline-variant p-6 min-h-screen lg:sticky lg:top-0 lg:h-screen">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-light-outline-variant">
            <ResilientImage
              src={BRAND_LOGO_URL}
              alt={t.brandName}
              className="w-12 h-12 rounded-full object-cover border-2 border-light-primary shrink-0"
              fallbackLabel="KNC"
            />
            <div className="min-w-0">
              <p className="font-title text-[16px] font-semibold text-light-primary leading-tight truncate">
                {t.brandName}
              </p>
              <p className="font-label text-[11px] font-medium text-light-on-surface-variant truncate">
                {t.brandSub}
              </p>
            </div>
          </div>

          <nav aria-label="Primary Navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-md text-left transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary font-semibold'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[18px] shrink-0 ${
                      isActive ? 'material-symbols-filled' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-label text-[14px] leading-5 whitespace-nowrap truncate">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-2 pt-4 border-t border-light-outline-variant">
          <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-md bg-light-surface-container-low">
            <span className="font-mono text-[11px] font-medium text-light-on-surface truncate">
              {t.priceRoundLabel}
            </span>
            <span className="font-label text-[11px] font-medium text-success shrink-0">
              {t.autoSavedLabel}
            </span>
          </div>

          <div className="flex items-center gap-2.5 p-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest">
            <div className="w-9 h-9 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center font-label text-[14px] font-semibold shrink-0">
              น
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-label text-[12px] font-semibold text-light-on-surface truncate">
                {t.userName}
              </p>
              <p className="font-label text-[11px] text-light-on-surface-variant truncate">
                {t.userEmail}
              </p>
            </div>
            <span
              className="material-symbols-outlined text-light-tertiary text-[18px] shrink-0"
              aria-hidden="true"
            >
              verified_user
            </span>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0 pb-24 lg:pb-0">
        <header className="no-print sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <ResilientImage
              src={BRAND_LOGO_URL}
              alt={t.brandName}
              className="w-9 h-9 rounded-full object-cover border border-light-primary lg:hidden shrink-0"
              fallbackLabel="KNC"
            />
            <div className="min-w-0">
              <h1 className="font-headline text-[18px] lg:text-[22px] font-bold text-light-on-surface leading-tight truncate">
                {pageMeta[activeView].title}
              </h1>
              <p className="font-label text-[11px] font-medium text-light-on-surface-variant truncate">
                {pageMeta[activeView].subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Language Selector"
              className="inline-flex items-center p-1 rounded-full bg-light-surface-container border border-light-outline-variant"
            >
              {(['th', 'en', 'mm'] as Language[]).map((code) => {
                const isSelected = lang === code;
                const label = code === 'th' ? 'ไทย' : code === 'en' ? 'EN' : 'မြန်မာ';
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    className={`px-3 py-1 rounded-full font-label text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 lg:px-8 py-6 flex flex-col gap-6">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="no-print lg:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant grid grid-cols-3 py-2 px-2"
      >
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 py-1 cursor-pointer ${
                isActive ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  isActive ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-label text-[11px] leading-4 whitespace-nowrap truncate max-w-full px-1">
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Non-intrusive Toast Notification */}
      {toastMessage ? (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-40 bg-light-inverse-surface text-light-inverse-on-surface px-4 py-2.5 rounded-md shadow-lg border border-light-outline/30 flex items-center gap-2 text-[13px] font-medium"
        >
          <span className="material-symbols-outlined text-[18px] text-brand-yellow" aria-hidden="true">
            check_circle
          </span>
          <span>{toastMessage}</span>
        </div>
      ) : null}
    </div>
  );
}
