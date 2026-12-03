import React, { useMemo, useState } from 'react';
import { formatBaht } from '../data/catalog';
import { I18N } from '../data/i18n';
import { Language, LedgerEntry, TransactionType } from '../types';

interface IncomeExpenseLedgerViewProps {
  lang: Language;
  entries: LedgerEntry[];
  onAddEntry: (entry: Omit<LedgerEntry, 'id'>) => void;
  onDeleteEntry: (id: string) => void;
}

export function IncomeExpenseLedgerView({
  lang,
  entries,
  onAddEntry,
  onDeleteEntry,
}: IncomeExpenseLedgerViewProps) {
  const t = I18N[lang];
  const [filterType, setFilterType] = useState<'all' | TransactionType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const [formType, setFormType] = useState<TransactionType>('income');
  const [formDate, setFormDate] = useState(new Date().toISOString().slice(0, 10));
  const [formCategory, setFormCategory] = useState('ขายไก่สด');
  const [formCounterparty, setFormCounterparty] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formAmount, setFormAmount] = useState('');
  const [formWeight, setFormWeight] = useState('');

  const totals = useMemo(() => {
    const income = entries
      .filter((e) => e.type === 'income')
      .reduce((sum, e) => sum + e.amount, 0);
    const expense = entries
      .filter((e) => e.type === 'expense')
      .reduce((sum, e) => sum + e.amount, 0);
    return { income, expense, net: income - expense };
  }, [entries]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((entry) => {
      if (filterType !== 'all' && entry.type !== filterType) return false;
      if (!q) return true;
      return (
        entry.description.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.counterparty.toLowerCase().includes(q) ||
        entry.date.includes(q)
      );
    });
  }, [entries, filterType, searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(formAmount);
    if (!formDescription.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) {
      return;
    }
    const numericWeight = parseFloat(formWeight);
    onAddEntry({
      date: formDate,
      type: formType,
      category: formCategory.trim() || (formType === 'income' ? 'ขายผลิตภัณฑ์ไก่' : 'ค่าใช้จ่ายทั่วไป'),
      description: formDescription.trim(),
      counterparty: formCounterparty.trim() || '-',
      weightKg: !Number.isNaN(numericWeight) && numericWeight > 0 ? numericWeight : undefined,
      amount: numericAmount,
    });
    setFormDescription('');
    setFormCounterparty('');
    setFormAmount('');
    setFormWeight('');
    setShowAddForm(false);
  };

  const handleExportCsv = () => {
    const headers = ['Date', 'Type', 'Category', 'Description', 'Counterparty', 'Weight(KG)', 'Amount(THB)'];
    const rows = filteredEntries.map((e) => [
      e.date,
      e.type,
      `"${e.category.replace(/"/g, '""')}"`,
      `"${e.description.replace(/"/g, '""')}"`,
      `"${e.counterparty.replace(/"/g, '""')}"`,
      e.weightKg ?? '',
      e.amount.toFixed(2),
    ]);
    const csv = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kainumchok-ledger-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* KPI Summary Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-sm flex flex-col gap-1">
          <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
            {t.totalIncome}
          </span>
          <span className="font-headline text-[28px] font-bold text-success tabular-nums">
            {formatBaht(totals.income)}
          </span>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-sm flex flex-col gap-1">
          <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
            {t.totalExpense}
          </span>
          <span className="font-headline text-[28px] font-bold text-light-primary tabular-nums">
            {formatBaht(totals.expense)}
          </span>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-sm flex flex-col gap-1">
          <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
            {t.netProfit}
          </span>
          <span
            className={`font-headline text-[28px] font-bold tabular-nums ${
              totals.net >= 0 ? 'text-light-on-surface' : 'text-light-error'
            }`}
          >
            {formatBaht(totals.net)}
          </span>
        </div>
      </section>

      {/* Toolbar: Filter, Search & Actions */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center p-1 rounded-full bg-light-surface-container-low border border-light-outline-variant">
            {(
              [
                { id: 'all', label: t.filterAll },
                { id: 'income', label: t.filterIncome },
                { id: 'expense', label: t.filterExpense },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterType(tab.id)}
                className={`px-3.5 py-1.5 rounded-full font-label text-[12px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filterType === tab.id
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <span
              className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="pl-9 pr-3 py-2 w-64 max-w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-[13px] font-semibold whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              download
            </span>
            <span>{t.exportCsvBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-[13px] font-semibold whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {showAddForm ? 'close' : 'add'}
            </span>
            <span>{t.addEntryBtn}</span>
          </button>
        </div>
      </section>

      {/* Collapsible New Entry Form */}
      {showAddForm ? (
        <form
          onSubmit={handleSubmit}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
        >
          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.colType}
            </label>
            <select
              value={formType}
              onChange={(e) => {
                const nextType = e.target.value as TransactionType;
                setFormType(nextType);
                setFormCategory(nextType === 'income' ? 'ขายไก่สด' : 'ขนส่งห้องเย็น');
              }}
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] focus:outline-none focus:border-light-primary"
            >
              <option value="income">{t.incomeLabel}</option>
              <option value="expense">{t.expenseLabel}</option>
            </select>
          </div>

          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.colDate}
            </label>
            <input
              type="date"
              required
              value={formDate}
              onChange={(e) => setFormDate(e.target.value)}
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.colCategory}
            </label>
            <input
              type="text"
              required
              value={formCategory}
              onChange={(e) => setFormCategory(e.target.value)}
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="md:col-span-3 flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.colCounterparty}
            </label>
            <input
              type="text"
              value={formCounterparty}
              onChange={(e) => setFormCounterparty(e.target.value)}
              placeholder="-"
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="md:col-span-3 flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.colAmount} (฿)
            </label>
            <input
              type="number"
              min="1"
              step="0.01"
              required
              value={formAmount}
              onChange={(e) => setFormAmount(e.target.value)}
              placeholder="0.00"
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] tabular-nums focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="md:col-span-7 flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.colDescription}
            </label>
            <input
              type="text"
              required
              value={formDescription}
              onChange={(e) => setFormDescription(e.target.value)}
              placeholder="..."
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="md:col-span-2 flex flex-col gap-1">
            <label className="font-label text-[12px] font-semibold text-light-on-surface-variant">
              {t.kgUnit}
            </label>
            <input
              type="number"
              min="0"
              step="1"
              value={formWeight}
              onChange={(e) => setFormWeight(e.target.value)}
              placeholder="Optional"
              className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-[13px] tabular-nums focus:outline-none focus:border-light-primary"
            />
          </div>

          <div className="md:col-span-3 flex justify-end gap-2">
            <button
              type="submit"
              className="w-full px-4 py-2 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-[13px] font-semibold cursor-pointer"
            >
              {t.addEntryBtn}
            </button>
          </div>
        </form>
      ) : null}

      {/* Ledger Table */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant text-light-on-surface-variant font-label text-[12px] font-semibold">
                <th className="py-3 px-4 whitespace-nowrap">{t.colDate}</th>
                <th className="py-3 px-4 whitespace-nowrap">{t.colType}</th>
                <th className="py-3 px-4 whitespace-nowrap">{t.colCategory}</th>
                <th className="py-3 px-4">{t.colDescription}</th>
                <th className="py-3 px-4 whitespace-nowrap">{t.colCounterparty}</th>
                <th className="py-3 px-4 text-right whitespace-nowrap">{t.colAmount}</th>
                <th className="py-3 px-4 text-center whitespace-nowrap">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant text-[13px]">
              {filteredEntries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-light-on-surface-variant">
                    {t.noLedgerRows}
                  </td>
                </tr>
              ) : (
                filteredEntries.map((entry) => {
                  const isIncome = entry.type === 'income';
                  return (
                    <tr
                      key={entry.id}
                      className="hover:bg-light-surface-container-low/60 transition-colors"
                    >
                      <td className="py-3 px-4 font-mono text-[12px] text-light-on-surface-variant tabular-nums whitespace-nowrap">
                        {entry.date}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full font-label text-[11px] font-semibold ${
                            isIncome
                              ? 'bg-success-container text-on-success-container'
                              : 'bg-light-error-container text-light-on-error-container'
                          }`}
                        >
                          {isIncome ? t.incomeLabel : t.expenseLabel}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-medium text-light-on-surface whitespace-nowrap">
                        {entry.category}
                      </td>
                      <td className="py-3 px-4 text-light-on-surface min-w-[220px]">
                        <span>{entry.description}</span>
                        {entry.weightKg ? (
                          <span className="ml-2 text-[11px] font-label text-light-on-surface-variant tabular-nums">
                            ({entry.weightKg.toLocaleString('en-US')} {t.kgUnit})
                          </span>
                        ) : null}
                      </td>
                      <td className="py-3 px-4 text-light-on-surface-variant whitespace-nowrap">
                        {entry.counterparty}
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-label font-semibold tabular-nums whitespace-nowrap ${
                          isIncome ? 'text-success' : 'text-light-primary'
                        }`}
                      >
                        {isIncome ? '+' : '-'}
                        {formatBaht(entry.amount)}
                      </td>
                      <td className="py-3 px-4 text-center whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onDeleteEntry(entry.id)}
                          aria-label={`Delete ${entry.description}`}
                          className="p-1.5 rounded-md text-light-on-surface-variant hover:text-light-error hover:bg-light-error-container/40 transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            delete
                          </span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
