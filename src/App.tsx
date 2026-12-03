import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { IncomeExpenseLedgerView } from './components/IncomeExpenseLedgerView';
import { OrderCatalogView } from './components/OrderCatalogView';
import { QuotationDownloadModal } from './components/QuotationDownloadModal';
import { QuotationGmailView } from './components/QuotationGmailView';
import {
  BRAND_LOGO_URL,
  formatBaht,
  getDiscountRate,
  INITIAL_CART_ITEMS,
  INITIAL_LEDGER_ENTRIES,
  PRODUCTS,
} from './data/catalog';
import { I18N } from './data/i18n';
import { ActiveView, CartItem, Language, LedgerEntry, SentQuotation } from './types';

const STORAGE_KEYS = {
  lang: 'kainumchok_lang',
  cart: 'kainumchok_cart',
  ledger: 'kainumchok_ledger',
  quotes: 'kainumchok_quotes',
};

function readStorage<T>(key: string, fallback: T, validate?: (val: unknown) => val is T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (validate && !validate(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

const isValidLang = (val: unknown): val is Language =>
  val === 'th' || val === 'en' || val === 'mm';

const isValidCart = (val: unknown): val is CartItem[] =>
  Array.isArray(val) &&
  val.every(
    (item) =>
      item &&
      typeof item === 'object' &&
      typeof (item as CartItem).productId === 'string' &&
      typeof (item as CartItem).pricePerKg === 'number' &&
      typeof (item as CartItem).kg === 'number' &&
      (item as CartItem).name &&
      typeof (item as CartItem).name.th === 'string'
  );

const isValidArray = <T,>(val: unknown): val is T[] => Array.isArray(val);

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    readStorage<Language>(STORAGE_KEYS.lang, 'th', isValidLang)
  );
  const [activeView, setActiveView] = useState<ActiveView>('orders');
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, INITIAL_CART_ITEMS, isValidCart)
  );
  const [ledgerEntries, setLedgerEntries] = useState<LedgerEntry[]>(() =>
    readStorage<LedgerEntry[]>(STORAGE_KEYS.ledger, INITIAL_LEDGER_ENTRIES, isValidArray)
  );
  const [sentQuotes, setSentQuotes] = useState<SentQuotation[]>(() =>
    readStorage<SentQuotation[]>(STORAGE_KEYS.quotes, [], isValidArray)
  );
  const [customerName, setCustomerName] = useState('');
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = I18N[lang];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // ignore storage quota error
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage quota error
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ledger, JSON.stringify(ledgerEntries));
    } catch {
      // ignore storage quota error
    }
  }, [ledgerEntries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.quotes, JSON.stringify(sentQuotes));
    } catch {
      // ignore storage quota error
    }
  }, [sentQuotes]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleAddToCart = (productId: string, kgDelta: number) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, kg: item.kg + kgDelta } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          pricePerKg: product.pricePerKg,
          kg: kgDelta,
        },
      ];
    });
    showToast(`${t.toastAddedCart}: ${product.name[lang]} (+${kgDelta} ${t.kgUnit})`);
  };

  const handleUpdateCartKg = (productId: string, newKg: number) => {
    if (newKg <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, kg: newKg } : item))
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleRecordOrderAsIncome = () => {
    if (cart.length === 0) return;
    const totalKg = cart.reduce((sum, item) => sum + item.kg, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.kg * item.pricePerKg, 0);
    const rate = getDiscountRate(totalKg);
    const netTotal = subtotal * (1 - rate);
    const summary = cart.map((i) => `${i.name[lang]} ${i.kg} ${t.kgUnit}`).join(', ');
    const pct = Math.round(rate * 100);

    const newEntry: LedgerEntry = {
      id: `tx-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      type: 'income',
      category: lang === 'th' ? 'คำสั่งซื้อเนื้อไก่' : 'Poultry Order',
      description: `${summary}${pct > 0 ? ` (ส่วนลด ${pct}%)` : ''}`,
      counterparty: customerName.trim() || (lang === 'th' ? 'ลูกค้าขายส่ง' : 'Wholesale Customer'),
      weightKg: totalKg,
      amount: netTotal,
    };

    setLedgerEntries((prev) => [newEntry, ...prev]);
    setActiveView('ledger');
    showToast(t.toastRecordedIncome);
  };

  const handleAddLedgerEntry = (entry: Omit<LedgerEntry, 'id'>) => {
    setLedgerEntries((prev) => [{ ...entry, id: `tx-${Date.now()}` }, ...prev]);
    showToast(t.toastEntryAdded);
  };

  const handleDeleteLedgerEntry = (id: string) => {
    setLedgerEntries((prev) => prev.filter((item) => item.id !== id));
    showToast(t.toastEntryDeleted);
  };

  const handleSaveQuotation = (quote: Omit<SentQuotation, 'id'>) => {
    setSentQuotes((prev) => [{ ...quote, id: `qt-${Date.now()}` }, ...prev]);
    showToast(t.toastQuoteSaved);
  };

  const totalKg = cart.reduce((sum, item) => sum + item.kg, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.kg * item.pricePerKg, 0);
  const discountRate = getDiscountRate(totalKg);
  const discountAmount = subtotal * discountRate;
  const netTotal = subtotal - discountAmount;

  return (
    <>
      <AppShell
        activeView={activeView}
        onNavigate={setActiveView}
        lang={lang}
        onChangeLang={setLang}
        toastMessage={toastMessage}
      >
        {activeView === 'orders' ? (
          <OrderCatalogView
            lang={lang}
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateCartKg={handleUpdateCartKg}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={() => setCart([])}
            onResetSampleCart={() => setCart(INITIAL_CART_ITEMS)}
            onOpenDownloadModal={() => setIsDownloadModalOpen(true)}
            onSendViaGmail={() => setActiveView('quotation')}
            onRecordAsIncome={handleRecordOrderAsIncome}
          />
        ) : null}

        {activeView === 'ledger' ? (
          <IncomeExpenseLedgerView
            lang={lang}
            entries={ledgerEntries}
            onAddEntry={handleAddLedgerEntry}
            onDeleteEntry={handleDeleteLedgerEntry}
          />
        ) : null}

        {activeView === 'quotation' ? (
          <QuotationGmailView
            lang={lang}
            cart={cart}
            customerName={customerName}
            onChangeCustomerName={setCustomerName}
            sentHistory={sentQuotes}
            onSaveQuotation={handleSaveQuotation}
            onNotify={showToast}
          />
        ) : null}
      </AppShell>

      <QuotationDownloadModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
        lang={lang}
        cart={cart}
        customerName={customerName}
        onChangeCustomerName={setCustomerName}
      />

      {/* Print-Only Formal Quotation Layout */}
      <div className="hidden print:block p-8 bg-white text-black">
        <div className="flex items-center justify-between border-b-2 border-[#A20513] pb-4 mb-6">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_LOGO_URL}
              alt={t.brandName}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-full object-cover border border-[#A20513]"
            />
            <div>
              <h1 className="text-xl font-bold text-[#A20513]">{t.modalCompany}</h1>
              <p className="text-sm text-gray-600">{t.ordersPageSubtitle}</p>
            </div>
          </div>
          <div className="text-right text-sm">
            <p className="font-semibold">{new Date().toISOString().slice(0, 10)}</p>
            <p>{customerName || '-'}</p>
          </div>
        </div>

        <table className="w-full border-collapse text-sm mb-6">
          <thead>
            <tr className="border-b border-gray-300 bg-gray-100">
              <th className="py-2 px-3 text-left">#</th>
              <th className="py-2 px-3 text-left">{t.colDescription}</th>
              <th className="py-2 px-3 text-right">{t.kgUnit}</th>
              <th className="py-2 px-3 text-right">฿ / {t.kgUnit}</th>
              <th className="py-2 px-3 text-right">{t.colAmount}</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, idx) => (
              <tr key={item.productId} className="border-b border-gray-200">
                <td className="py-2 px-3">{idx + 1}</td>
                <td className="py-2 px-3">{item.name[lang]}</td>
                <td className="py-2 px-3 text-right tabular-nums">
                  {item.kg.toLocaleString('en-US')}
                </td>
                <td className="py-2 px-3 text-right tabular-nums">
                  {formatBaht(item.pricePerKg)}
                </td>
                <td className="py-2 px-3 text-right tabular-nums font-semibold">
                  {formatBaht(item.kg * item.pricePerKg)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="ml-auto max-w-xs space-y-1.5 text-sm">
          <div className="flex justify-between">
            <span>{t.modalTotalWeight}</span>
            <span className="tabular-nums">
              {totalKg.toLocaleString('en-US')} {t.kgUnit}
            </span>
          </div>
          <div className="flex justify-between">
            <span>{t.cartSubtotal}</span>
            <span className="tabular-nums">{formatBaht(subtotal)}</span>
          </div>
          <div className="flex justify-between text-[#15803D]">
            <span>
              {t.modalDiscountTier} ({Math.round(discountRate * 100)}%)
            </span>
            <span className="tabular-nums">-{formatBaht(discountAmount)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-gray-400 text-base font-bold text-[#A20513]">
            <span>{t.modalNetTotal}</span>
            <span className="tabular-nums">{formatBaht(netTotal)}</span>
          </div>
        </div>
      </div>
    </>
  );
}
