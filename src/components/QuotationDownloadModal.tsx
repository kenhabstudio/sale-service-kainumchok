import { useState } from 'react';
import { BRAND_LOGO_URL, formatBaht, getDiscountRate } from '../data/catalog';
import { I18N } from '../data/i18n';
import { CartItem, Language } from '../types';
import { ResilientImage } from './ResilientImage';

interface QuotationDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  cart: CartItem[];
  customerName: string;
  onChangeCustomerName: (val: string) => void;
}

export function QuotationDownloadModal({
  isOpen,
  onClose,
  lang,
  cart,
  customerName,
  onChangeCustomerName,
}: QuotationDownloadModalProps) {
  const t = I18N[lang];
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const totalKg = cart.reduce((sum, item) => sum + item.kg, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.kg * item.pricePerKg, 0);
  const rate = getDiscountRate(totalKg);
  const discountAmount = subtotal * rate;
  const netTotal = subtotal - discountAmount;
  const pct = Math.round(rate * 100);

  const handleDownloadHtml = () => {
    const today = new Date().toISOString().slice(0, 10);
    const rowsHtml = cart
      .map(
        (item, index) => `
      <tr>
        <td style="padding:10px;border-bottom:1px solid #E4BEBA;text-align:center;">${index + 1}</td>
        <td style="padding:10px;border-bottom:1px solid #E4BEBA;">${item.name[lang]}</td>
        <td style="padding:10px;border-bottom:1px solid #E4BEBA;text-align:right;">${item.kg.toLocaleString('en-US')} ${t.kgUnit}</td>
        <td style="padding:10px;border-bottom:1px solid #E4BEBA;text-align:right;">${formatBaht(item.pricePerKg)}</td>
        <td style="padding:10px;border-bottom:1px solid #E4BEBA;text-align:right;font-weight:600;">${formatBaht(item.kg * item.pricePerKg)}</td>
      </tr>`
      )
      .join('');

    const htmlDoc = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <title>${t.modalTitle} - ${today}</title>
  <style>
    body { font-family: "Noto Sans Thai", sans-serif; color: #271816; background: #FFF8F7; padding: 32px; }
    .sheet { max-width: 820px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E4BEBA; border-radius: 12px; padding: 32px; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #A20513; padding-bottom: 16px; margin-bottom: 24px; }
    h1 { margin: 0; color: #A20513; font-size: 22px; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
    th { background: #FFF0EF; padding: 10px; text-align: left; border-bottom: 1px solid #E4BEBA; font-size: 13px; }
    .totals { margin-top: 24px; margin-left: auto; width: 320px; }
    .totals div { display: flex; justify-content: space-between; padding: 6px 0; }
    .net { border-top: 2px solid #E4BEBA; padding-top: 10px; font-size: 18px; font-weight: 700; color: #A20513; }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div>
        <h1>${t.modalCompany}</h1>
        <div style="font-size:13px;color:#5B403D;">${t.ordersPageSubtitle}</div>
      </div>
      <div style="text-align:right;font-size:13px;">
        <div><strong>Date:</strong> ${today}</div>
        <div><strong>Customer:</strong> ${customerName || '-'}</div>
      </div>
    </div>
    <table>
      <thead>
        <tr>
          <th style="text-align:center;">#</th>
          <th>Product</th>
          <th style="text-align:right;">Weight</th>
          <th style="text-align:right;">Unit Price</th>
          <th style="text-align:right;">Amount</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    <div class="totals">
      <div><span>${t.modalTotalWeight}</span><span>${totalKg.toLocaleString('en-US')} ${t.kgUnit}</span></div>
      <div><span>${t.cartSubtotal}</span><span>${formatBaht(subtotal)}</span></div>
      <div style="color:#15803D;"><span>${t.modalDiscountTier} (${pct}%)</span><span>-${formatBaht(discountAmount)}</span></div>
      <div class="net"><span>${t.modalNetTotal}</span><span>${formatBaht(netTotal)}</span></div>
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quotation-kainumchok-${today}.html`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-lg flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
          <div className="flex items-center gap-2.5">
            <ResilientImage
              src={BRAND_LOGO_URL}
              alt={t.brandName}
              className="w-10 h-10 rounded-full object-cover border border-light-primary shrink-0"
              fallbackLabel="KNC"
            />
            <div>
              <h3
                id="download-modal-title"
                className="font-title text-[16px] font-semibold text-light-on-surface"
              >
                {t.modalTitle}
              </h3>
              <p className="font-label text-[11px] font-medium text-light-on-surface-variant">
                {t.modalCompany}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modalBtnClose}
            className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="modal-customer-input"
            className="font-label text-[12px] font-semibold text-light-on-surface-variant"
          >
            {t.modalCustomerLabel}
          </label>
          <input
            id="modal-customer-input"
            type="text"
            value={customerName}
            onChange={(e) => onChangeCustomerName(e.target.value)}
            placeholder={t.modalCustomerPlaceholder}
            className="w-full px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[14px] text-light-on-surface focus:outline-none focus:border-light-primary"
          />
        </div>

        <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5 text-[14px]">
          <div className="flex justify-between">
            <span className="text-light-on-surface-variant">{t.modalTotalWeight}</span>
            <span className="font-label text-[14px] font-semibold tabular-nums">
              {totalKg.toLocaleString('en-US')} {t.kgUnit}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-light-on-surface-variant">{t.modalDiscountTier}</span>
            <span className="font-label text-[14px] font-semibold text-success tabular-nums">
              {pct}% (-{formatBaht(discountAmount)})
            </span>
          </div>
          <div className="flex justify-between pt-2 border-t border-light-outline-variant">
            <span className="font-title text-[16px] font-semibold">{t.modalNetTotal}</span>
            <span className="font-headline text-[22px] font-bold text-light-primary tabular-nums">
              {formatBaht(netTotal)}
            </span>
          </div>
        </div>

        <div className="p-3 rounded-md bg-light-tertiary-container text-light-on-tertiary-container text-[13px] flex items-start gap-2">
          <span className="material-symbols-outlined text-[18px] shrink-0 mt-0.5" aria-hidden="true">
            info
          </span>
          <p className="font-body leading-relaxed">{t.modalExportNote}</p>
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-[13px] font-semibold cursor-pointer"
          >
            {t.modalBtnPrint}
          </button>
          <button
            type="button"
            onClick={handleDownloadHtml}
            className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-[13px] font-semibold cursor-pointer"
          >
            {downloaded ? '✓ Downloaded' : t.modalBtnDownloadHtml}
          </button>
        </div>
      </div>
    </div>
  );
}
