import { useEffect, useMemo, useState } from 'react';
import { formatBaht, getDiscountRate } from '../data/catalog';
import { I18N } from '../data/i18n';
import { CartItem, Language, SentQuotation } from '../types';

interface QuotationGmailViewProps {
  lang: Language;
  cart: CartItem[];
  customerName: string;
  onChangeCustomerName: (val: string) => void;
  sentHistory: SentQuotation[];
  onSaveQuotation: (quote: Omit<SentQuotation, 'id'>) => void;
  onNotify: (msg: string) => void;
}

export function QuotationGmailView({
  lang,
  cart,
  customerName,
  onChangeCustomerName,
  sentHistory,
  onSaveQuotation,
  onNotify,
}: QuotationGmailViewProps) {
  const t = I18N[lang];
  const today = new Date().toISOString().slice(0, 10);

  const [quoteNumber, setQuoteNumber] = useState(`QT-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(today);
  const [paymentTerms, setPaymentTerms] = useState('โอนชำระเมื่อส่งมอบสินค้า (COD / Bank Transfer)');
  const [notes, setNotes] = useState('จัดส่งด้วยรถห้องเย็นควบคุมอุณหภูมิ 0-4°C');

  const totalKg = cart.reduce((sum, item) => sum + item.kg, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.kg * item.pricePerKg, 0);
  const discountRate = getDiscountRate(totalKg);
  const discountAmount = subtotal * discountRate;
  const netTotal = subtotal - discountAmount;
  const discountPct = Math.round(discountRate * 100);

  const generatedSubject = useMemo(() => {
    const client = customerName.trim() || (lang === 'th' ? 'ลูกค้าคนสำคัญ' : 'Valued Customer');
    if (lang === 'th') {
      return `[ใบเสนอราคา ${quoteNumber}] บริษัท ไก่นำโชค จำกัด - เสนอราคาสินค้าเนื้อไก่ (${client})`;
    }
    if (lang === 'mm') {
      return `[ဈေးနှုန်းလွှာ ${quoteNumber}] Kai Nam Chok Co. - ${client}`;
    }
    return `[Quotation ${quoteNumber}] Kai Nam Chok Co. Wholesale Poultry - ${client}`;
  }, [quoteNumber, customerName, lang]);

  const generatedBody = useMemo(() => {
    const client = customerName.trim() || (lang === 'th' ? 'ลูกค้า' : 'Customer');
    const lines = cart
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name[lang]} — ${item.kg.toLocaleString('en-US')} ${t.kgUnit} × ${formatBaht(item.pricePerKg)} = ${formatBaht(item.kg * item.pricePerKg)}`
      )
      .join('\n');

    if (lang === 'th') {
      return `เรียน คุณ${client}

บริษัท ไก่นำโชค จำกัด (Siam Feed & Food) ขอส่งใบเสนอราคาเลขที่ ${quoteNumber} รอบราคา 1-15 ธ.ค. 2569 ดังรายละเอียดต่อไปนี้:

${lines || '(ยังไม่มีรายการสินค้า)'}

น้ำหนักรวมทั้งหมด: ${totalKg.toLocaleString('en-US')} กก.
ยอดรวมก่อนส่วนลด: ${formatBaht(subtotal)}
ส่วนลดปริมาณ (${discountPct}%): -${formatBaht(discountAmount)}
ยอดรวมสุทธิ: ${formatBaht(netTotal)}

วันที่จัดส่ง: ${deliveryDate}
เงื่อนไขการชำระเงิน: ${paymentTerms}
หมายเหตุ: ${notes}

ขอแสดงความนับถือ
นรินทร์ ยุรยาตร์สัมพันธ์
บริษัท ไก่นำโชค จำกัด (narin@gmail.com)`;
    }

    return `Dear ${client},

Please find the wholesale poultry quotation (${quoteNumber}) from Kai Nam Chok Co. (Siam Feed & Food):

${lines || '(No items selected)'}

Total Weight: ${totalKg.toLocaleString('en-US')} KG
Subtotal: ${formatBaht(subtotal)}
Volume Discount (${discountPct}%): -${formatBaht(discountAmount)}
Net Total: ${formatBaht(netTotal)}

Delivery Date: ${deliveryDate}
Payment Terms: ${paymentTerms}
Notes: ${notes}

Best regards,
Narin Yurayatsamphan
Kai Nam Chok Co. (narin@gmail.com)`;
  }, [
    cart,
    customerName,
    deliveryDate,
    discountAmount,
    discountPct,
    lang,
    netTotal,
    notes,
    paymentTerms,
    quoteNumber,
    subtotal,
    t.kgUnit,
    totalKg,
  ]);

  const [subject, setSubject] = useState(generatedSubject);
  const [body, setBody] = useState(generatedBody);

  useEffect(() => {
    setSubject(generatedSubject);
    setBody(generatedBody);
  }, [generatedSubject, generatedBody]);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    customerEmail.trim()
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      onNotify(t.toastCopied);
    } catch {
      onNotify(t.toastCopied);
    }
  };

  const handleSaveHistory = () => {
    const itemsSummary = cart
      .map((item) => `${item.name[lang]} (${item.kg} ${t.kgUnit})`)
      .join(', ');
    onSaveQuotation({
      quoteNumber,
      date: today,
      customerName: customerName.trim() || '-',
      customerEmail: customerEmail.trim() || '-',
      totalKg,
      discountRate,
      netTotal,
      itemsSummary: itemsSummary || '-',
    });
    setQuoteNumber(`QT-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Customer Form + Order Preview */}
        <section className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-sm flex flex-col gap-4">
          <h2 className="font-title text-[16px] font-semibold text-light-on-surface border-b border-light-outline-variant pb-2.5">
            {t.quoteDetailsHeading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                {t.quoteNumberLabel}
              </label>
              <input
                type="text"
                value={quoteNumber}
                onChange={(e) => setQuoteNumber(e.target.value)}
                className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-low font-mono text-[13px] focus:outline-none focus:border-light-primary"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                {t.deliveryDateLabel}
              </label>
              <input
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] focus:outline-none focus:border-light-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.customerNameLabel}
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => onChangeCustomerName(e.target.value)}
              placeholder={t.modalCustomerPlaceholder}
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[14px] focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.customerEmailLabel}
            </label>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="customer@gmail.com"
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[14px] focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.paymentTermsLabel}
            </label>
            <input
              type="text"
              value={paymentTerms}
              onChange={(e) => setPaymentTerms(e.target.value)}
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.notesLabel}
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] focus:outline-none focus:border-light-primary"
            />
          </div>

          {/* Active Order Snapshot */}
          <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-light-on-surface-variant">{t.modalTotalWeight}</span>
              <span className="font-semibold tabular-nums">
                {totalKg.toLocaleString('en-US')} {t.kgUnit}
              </span>
            </div>
            <div className="flex items-center justify-between text-[13px] text-success">
              <span>
                {t.modalDiscountTier} ({discountPct}%)
              </span>
              <span className="font-semibold tabular-nums">-{formatBaht(discountAmount)}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
              <span className="font-title text-[15px] font-semibold">{t.cartTotal}</span>
              <span className="font-headline text-[22px] font-bold text-light-primary tabular-nums">
                {formatBaht(netTotal)}
              </span>
            </div>
          </div>
        </section>

        {/* Right: Gmail Composer */}
        <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-2.5">
            <h2 className="font-title text-[16px] font-semibold text-light-on-surface">
              {t.emailComposerHeading}
            </h2>
            <span className="font-label text-[12px] text-light-tertiary font-semibold">
              {t.userEmail}
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.emailSubjectLabel}
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[14px] font-medium focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.emailBodyLabel}
            </label>
            <textarea
              rows={13}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="px-3 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] leading-relaxed font-body focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-[13px] font-semibold whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                content_copy
              </span>
              <span>{t.btnCopyEmail}</span>
            </button>

            <button
              type="button"
              onClick={handleSaveHistory}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-light-secondary-container text-light-on-secondary-container hover:opacity-90 font-label text-[13px] font-semibold whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                bookmark_add
              </span>
              <span>{t.btnSaveQuoteLog}</span>
            </button>

            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleSaveHistory}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-[13px] font-semibold whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                send
              </span>
              <span>{t.btnOpenGmail}</span>
            </a>
          </div>
        </section>
      </div>

      {/* Saved Quotation History */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-sm flex flex-col gap-3">
        <h3 className="font-title text-[16px] font-semibold text-light-on-surface">
          {t.sentHistoryHeading}
        </h3>
        {sentHistory.length === 0 ? (
          <p className="text-[13px] text-light-on-surface-variant py-3">{t.noSentQuotes}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant text-light-on-surface-variant font-label text-[12px] font-semibold">
                  <th className="py-2.5 px-3">{t.quoteNumberLabel}</th>
                  <th className="py-2.5 px-3">{t.colDate}</th>
                  <th className="py-2.5 px-3">{t.customerNameLabel}</th>
                  <th className="py-2.5 px-3">{t.colDescription}</th>
                  <th className="py-2.5 px-3 text-right">{t.kgUnit}</th>
                  <th className="py-2.5 px-3 text-right">{t.colAmount}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {sentHistory.map((item) => (
                  <tr key={item.id}>
                    <td className="py-2.5 px-3 font-mono text-[12px] font-semibold text-light-primary whitespace-nowrap">
                      {item.quoteNumber}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[12px] tabular-nums whitespace-nowrap">
                      {item.date}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span className="font-medium text-light-on-surface">{item.customerName}</span>
                      {item.customerEmail !== '-' ? (
                        <span className="ml-1.5 text-[11px] text-light-on-surface-variant">
                          ({item.customerEmail})
                        </span>
                      ) : null}
                    </td>
                    <td className="py-2.5 px-3 text-light-on-surface-variant max-w-xs truncate">
                      {item.itemsSummary}
                    </td>
                    <td className="py-2.5 px-3 text-right tabular-nums whitespace-nowrap">
                      {item.totalKg.toLocaleString('en-US')} {t.kgUnit}
                    </td>
                    <td className="py-2.5 px-3 text-right font-semibold text-light-primary tabular-nums whitespace-nowrap">
                      {formatBaht(item.netTotal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
