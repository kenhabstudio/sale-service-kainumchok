import { useState } from 'react';
import { formatBaht, getDiscountRate, PRICE_SHEET_IMAGE_URL, PRODUCTS } from '../data/catalog';
import { I18N } from '../data/i18n';
import { CartItem, Language, ProductCategory } from '../types';
import { ResilientImage } from './ResilientImage';

interface OrderCatalogViewProps {
  lang: Language;
  cart: CartItem[];
  onAddToCart: (productId: string, kgDelta: number) => void;
  onUpdateCartKg: (productId: string, newKg: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  onResetSampleCart: () => void;
  onOpenDownloadModal: () => void;
  onSendViaGmail: () => void;
  onRecordAsIncome: () => void;
}

export function OrderCatalogView({
  lang,
  cart,
  onAddToCart,
  onUpdateCartKg,
  onRemoveFromCart,
  onClearCart,
  onResetSampleCart,
  onOpenDownloadModal,
  onSendViaGmail,
  onRecordAsIncome,
}: OrderCatalogViewProps) {
  const t = I18N[lang];
  const [category, setCategory] = useState<ProductCategory>('all');
  const [showPriceSheetModal, setShowPriceSheetModal] = useState(false);

  const filteredProducts = PRODUCTS.filter(
    (p) => category === 'all' || p.category === category
  );

  const totalKg = cart.reduce((sum, item) => sum + item.kg, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.kg * item.pricePerKg, 0);
  const discountRate = getDiscountRate(totalKg);
  const discountAmount = subtotal * discountRate;
  const netTotal = subtotal - discountAmount;

  const discountLabel =
    discountRate === 0.07
      ? t.discountLabel7
      : discountRate === 0.05
        ? t.discountLabel5
        : t.discountLabel0;

  return (
    <>
      {/* Category Filter & Price Sheet Reference Banner */}
      <section className="flex flex-wrap items-center justify-between gap-4 bg-light-secondary-container text-light-on-secondary-container rounded-lg p-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setShowPriceSheetModal(true)}
            title={t.priceSheetModalTitle}
            className="relative group shrink-0 rounded-sm overflow-hidden border border-light-outline-variant cursor-pointer focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <ResilientImage
              src={PRICE_SHEET_IMAGE_URL}
              alt={t.priceSheetModalTitle}
              className="w-14 h-16 object-cover transition-transform duration-150 group-hover:scale-105"
              fallbackLabel="Price"
            />
          </button>
          <div>
            <h2 className="font-title text-[16px] font-semibold leading-6 text-balance">
              {t.bannerTitle}
            </h2>
            <p className="font-body text-[14px] leading-[21px]">{t.bannerDesc}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: `${t.catAll} (${PRODUCTS.length})` },
              {
                id: 'fresh',
                label: `${t.catFresh} (${PRODUCTS.filter((p) => p.category === 'fresh').length})`,
              },
              {
                id: 'marinated',
                label: `${t.catMarinated} (${PRODUCTS.filter((p) => p.category === 'marinated').length})`,
              },
            ] as { id: ProductCategory; label: string }[]
          ).map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-full font-label text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Product Catalog + Order Cart Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Product Cards Grid */}
        <section className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
          {filteredProducts.map((product) => {
            if (product.featured) {
              return (
                <article
                  key={product.id}
                  className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden shadow-sm flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="relative h-44 bg-light-surface-container-low">
                      <ResilientImage
                        src={product.imageUrl}
                        alt={product.name[lang]}
                        className="w-full h-full object-cover"
                        fallbackLabel={product.name[lang]}
                      />
                      {product.badge ? (
                        <span
                          className={`absolute top-3 right-3 px-2.5 py-1 rounded-full font-label text-[12px] font-semibold ${
                            product.badgeTone === 'primary'
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-secondary-container text-light-on-secondary-container'
                          }`}
                        >
                          {product.badge[lang]}
                        </span>
                      ) : null}
                    </div>
                    <div className="p-4 flex flex-col gap-1">
                      <h3 className="font-title text-[16px] font-semibold leading-6 text-light-on-surface">
                        {product.name[lang]}
                      </h3>
                      <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                        {product.specs[lang]}
                      </p>
                    </div>
                  </div>

                  <footer className="px-4 py-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                    <span className="font-title text-[18px] font-semibold text-light-primary tabular-nums whitespace-nowrap">
                      ฿{product.pricePerKg.toFixed(2)}{' '}
                      <span className="text-[12px] font-semibold text-light-on-surface-variant">
                        {t.perKg}
                      </span>
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product.id, 10)}
                        className="px-2.5 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {t.btnAdd10}
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(product.id, 50)}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          add
                        </span>
                        <span>{t.btnAdd50}</span>
                      </button>
                    </div>
                  </footer>
                </article>
              );
            }

            return (
              <article
                key={product.id}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 shadow-sm flex flex-col justify-between gap-2 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block font-label text-[11px] font-medium px-2 py-0.5 rounded-full bg-light-surface-container text-light-primary">
                      {product.specs[lang]}
                    </span>
                    <h3 className="font-title text-[16px] font-semibold leading-6 text-light-on-surface mt-1.5">
                      {product.name[lang]}
                    </h3>
                  </div>
                  <span className="font-label text-[12px] font-semibold text-light-on-surface-variant shrink-0">
                    {product.proteinCode || product.unitPack[lang]}
                  </span>
                </div>

                <footer className="pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2">
                  <span className="font-title text-[18px] font-semibold text-light-primary tabular-nums whitespace-nowrap">
                    ฿{product.pricePerKg.toFixed(2)}{' '}
                    <span className="text-[12px] font-semibold text-light-on-surface-variant">
                      {t.perKg}
                    </span>
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onAddToCart(product.id, 10)}
                      className="px-2.5 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {t.btnAdd10}
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product.id, 50)}
                      className="px-3.5 py-2 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {t.btnAdd50}
                    </button>
                  </div>
                </footer>
              </article>
            );
          })}
        </section>

        {/* Sticky Order Summary */}
        <aside className="lg:col-span-4 lg:sticky lg:top-20 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-2.5">
            <h2 className="font-title text-[18px] font-semibold text-light-on-surface">
              {t.cartTitle}
            </h2>
            <span className="px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-[12px] font-semibold tabular-nums">
              {totalKg.toLocaleString('en-US')} {t.kgUnit}
            </span>
          </div>

          {/* Volume Discount Tier Indicator */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-md bg-light-surface-container-low border border-light-outline-variant">
            <div
              className={`px-2.5 py-1.5 rounded-sm text-center font-label text-[11px] font-medium transition-colors ${
                discountRate === 0.05
                  ? 'bg-success-container text-on-success-container font-semibold'
                  : 'text-light-on-surface-variant'
              }`}
            >
              <span>{discountRate === 0.05 ? t.tier100Active : t.tier100}</span>
            </div>
            <div
              className={`px-2.5 py-1.5 rounded-sm text-center font-label text-[11px] font-medium transition-colors ${
                discountRate === 0.07
                  ? 'bg-success-container text-on-success-container font-semibold'
                  : 'text-light-on-surface-variant'
              }`}
            >
              <span>{discountRate === 0.07 ? t.tier200Active : t.tier200}</span>
            </div>
          </div>

          {/* Cart Items */}
          {cart.length === 0 ? (
            <div className="py-6 px-3 text-center rounded-md bg-light-surface-container-low border border-dashed border-light-outline-variant flex flex-col items-center gap-2">
              <span
                className="material-symbols-outlined text-[28px] text-light-on-surface-variant"
                aria-hidden="true"
              >
                shopping_bag
              </span>
              <p className="font-title text-[14px] font-semibold text-light-on-surface">
                {t.cartEmptyTitle}
              </p>
              <p className="font-body text-[12px] text-light-on-surface-variant">
                {t.cartEmptyDesc}
              </p>
              <button
                type="button"
                onClick={onResetSampleCart}
                className="mt-1 px-3 py-1.5 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-[12px] font-semibold cursor-pointer"
              >
                {t.cartResetSample}
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2 text-[14px] max-h-72 overflow-y-auto pr-0.5">
              {cart.map((item) => {
                const lineTotal = item.kg * item.pricePerKg;
                return (
                  <div
                    key={item.productId}
                    className="flex flex-col gap-1.5 py-2 border-b border-light-outline-variant"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-medium text-light-on-surface text-balance leading-snug">
                          {item.name[lang]}
                        </p>
                        <p className="font-label text-[11px] font-medium text-light-on-surface-variant tabular-nums">
                          {item.kg.toLocaleString('en-US')} {t.kgUnit} × ฿
                          {item.pricePerKg.toFixed(2)}
                        </p>
                      </div>
                      <span className="font-label text-[14px] font-semibold text-light-on-surface tabular-nums shrink-0">
                        {formatBaht(lineTotal)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-md border border-light-outline-variant bg-light-surface-container-low">
                        <button
                          type="button"
                          aria-label="Decrease 10 kg"
                          onClick={() => onUpdateCartKg(item.productId, item.kg - 10)}
                          className="px-2 py-0.5 text-[12px] font-semibold text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                        >
                          -10
                        </button>
                        <input
                          type="number"
                          min={1}
                          step={5}
                          aria-label={`${item.name[lang]} kg`}
                          value={item.kg}
                          onChange={(e) => {
                            const val = parseInt(e.target.value, 10);
                            if (!Number.isNaN(val)) {
                              onUpdateCartKg(item.productId, Math.max(0, val));
                            }
                          }}
                          className="w-14 text-center bg-transparent text-[12px] font-semibold tabular-nums text-light-on-surface border-x border-light-outline-variant py-0.5 focus:outline-none"
                        />
                        <button
                          type="button"
                          aria-label="Increase 10 kg"
                          onClick={() => onUpdateCartKg(item.productId, item.kg + 10)}
                          className="px-2 py-0.5 text-[12px] font-semibold text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                        >
                          +10
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveFromCart(item.productId)}
                        aria-label={`Remove ${item.name[lang]}`}
                        className="text-light-on-surface-variant hover:text-light-error transition-colors p-1 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          delete
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-[11px] font-medium text-light-on-surface-variant hover:text-light-error underline cursor-pointer"
                >
                  {t.cartClear}
                </button>
              </div>
            </div>
          )}

          {/* Price Breakdown with Tiered Discount */}
          <div className="flex flex-col gap-1.5 pt-2 border-t border-light-outline-variant">
            <div className="flex items-center justify-between text-[14px] text-light-on-surface-variant">
              <span>{t.cartSubtotal}</span>
              <span className="tabular-nums">{formatBaht(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-[14px] text-success">
              <span className="font-label text-[12px] font-semibold">{discountLabel}</span>
              <span className="font-label text-[12px] font-semibold tabular-nums">
                -{formatBaht(discountAmount)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-1.5">
              <span className="font-title text-[16px] font-semibold text-light-on-surface">
                {t.cartTotal}
              </span>
              <span className="font-headline text-[28px] font-bold leading-9 text-light-primary tabular-nums">
                {formatBaht(netTotal)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              disabled={cart.length === 0}
              onClick={onOpenDownloadModal}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-45 font-label text-[14px] font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                download
              </span>
              <span>{t.btnDownloadQuote}</span>
            </button>

            <button
              type="button"
              disabled={cart.length === 0}
              onClick={onSendViaGmail}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-light-secondary-container text-light-on-secondary-container hover:opacity-90 disabled:opacity-45 font-label text-[14px] font-semibold transition-opacity cursor-pointer disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                request_quote
              </span>
              <span>{t.btnToQuote}</span>
            </button>

            <button
              type="button"
              disabled={cart.length === 0}
              onClick={onRecordAsIncome}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-45 font-label text-[13px] font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                account_balance_wallet
              </span>
              <span>{t.btnRecordIncome}</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Price Sheet Lightbox Modal */}
      {showPriceSheetModal ? (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="price-sheet-modal-title"
          onClick={() => setShowPriceSheetModal(false)}
        >
          <div
            className="w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-lg flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
              <h3
                id="price-sheet-modal-title"
                className="font-title text-[16px] font-semibold text-light-on-surface"
              >
                {t.priceSheetModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setShowPriceSheetModal(false)}
                aria-label={t.modalBtnClose}
                className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="max-h-[70vh] overflow-auto rounded-md border border-light-outline-variant bg-light-surface-container-low">
              <ResilientImage
                src={PRICE_SHEET_IMAGE_URL}
                alt={t.priceSheetModalTitle}
                className="w-full h-auto object-contain"
                fallbackLabel={t.priceSheetModalTitle}
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
