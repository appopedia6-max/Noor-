import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Coins, RotateCcw, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface CurrencyConfig {
  code: string;
  symbol: string;
  label: string;
  goldPerGram: number;
  silverPerGram: number;
  fitraPerPerson: number;
}

const CURRENCIES: CurrencyConfig[] = [
  { code: 'PKR', symbol: 'Rs', label: 'Pakistan (PKR)', goldPerGram: 24500, silverPerGram: 310, fitraPerPerson: 300 },
  { code: 'INR', symbol: '₹', label: 'India (INR)', goldPerGram: 7800, silverPerGram: 95, fitraPerPerson: 90 },
  { code: 'BDT', symbol: '৳', label: 'Bangladesh (BDT)', goldPerGram: 11500, silverPerGram: 140, fitraPerPerson: 115 },
  { code: 'EUR', symbol: '€', label: 'Europe (EUR)', goldPerGram: 80, silverPerGram: 0.95, fitraPerPerson: 10 },
  { code: 'GBP', symbol: '£', label: 'UK (GBP)', goldPerGram: 68, silverPerGram: 0.8, fitraPerPerson: 7 },
  { code: 'USD', symbol: '$', label: 'USA / Global (USD)', goldPerGram: 86, silverPerGram: 1.05, fitraPerPerson: 12 },
  { code: 'SAR', symbol: 'SAR', label: 'Saudi Arabia (SAR)', goldPerGram: 325, silverPerGram: 3.9, fitraPerPerson: 25 },
  { code: 'AED', symbol: 'AED', label: 'UAE (AED)', goldPerGram: 315, silverPerGram: 3.8, fitraPerPerson: 25 },
  { code: 'IDR', symbol: 'Rp', label: 'Indonesia (IDR)', goldPerGram: 1450000, silverPerGram: 17000, fitraPerPerson: 45000 },
  { code: 'MYR', symbol: 'RM', label: 'Malaysia (MYR)', goldPerGram: 390, silverPerGram: 4.6, fitraPerPerson: 15 },
  { code: 'TRY', symbol: '₺', label: 'Türkiye (TRY)', goldPerGram: 3100, silverPerGram: 37, fitraPerPerson: 180 },
];

const GOLD_NISAB_GRAMS = 87.48;
const SILVER_NISAB_GRAMS = 612.36;
const STORE_KEY = 'noor_zakat_v1';

interface ZakatState {
  currency: string;
  nisabType: 'silver' | 'gold';
  goldPrice: string;
  silverPrice: string;
  cash: string;
  bank: string;
  goldGrams: string;
  silverGrams: string;
  investments: string;
  business: string;
  receivable: string;
  liabilities: string;
  familyCount: string;
  fitraRate: string;
}

function defaultState(code = 'PKR'): ZakatState {
  const cur = CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];
  return {
    currency: cur.code,
    nisabType: 'silver',
    goldPrice: String(cur.goldPerGram),
    silverPrice: String(cur.silverPerGram),
    cash: '',
    bank: '',
    goldGrams: '',
    silverGrams: '',
    investments: '',
    business: '',
    receivable: '',
    liabilities: '',
    familyCount: '4',
    fitraRate: String(cur.fitraPerPerson),
  };
}

function num(v: string): number {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export const ZakatPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [tab, setTab] = useState<'zakat' | 'fitra'>('zakat');
  const [state, setState] = useState<ZakatState>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (saved?.currency) return { ...defaultState(saved.currency), ...saved };
    } catch {
      // ignore
    }
    return defaultState('PKR');
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const currency = CURRENCIES.find((c) => c.code === state.currency) ?? CURRENCIES[0];

  const calc = useMemo(() => {
    const goldVal = num(state.goldGrams) * num(state.goldPrice);
    const silverVal = num(state.silverGrams) * num(state.silverPrice);
    const totalAssets =
      num(state.cash) +
      num(state.bank) +
      goldVal +
      silverVal +
      num(state.investments) +
      num(state.business) +
      num(state.receivable);
    const liabilities = num(state.liabilities);
    const netWealth = Math.max(0, totalAssets - liabilities);
    const nisabThreshold =
      state.nisabType === 'gold'
        ? GOLD_NISAB_GRAMS * num(state.goldPrice)
        : SILVER_NISAB_GRAMS * num(state.silverPrice);
    const eligible = netWealth >= nisabThreshold && nisabThreshold > 0;
    const zakatDue = eligible ? netWealth * 0.025 : 0;
    const fitraDue = Math.max(1, Math.round(num(state.familyCount))) * num(state.fitraRate);
    return { goldVal, silverVal, totalAssets, liabilities, netWealth, nisabThreshold, eligible, zakatDue, fitraDue };
  }, [state]);

  const fmt = (n: number) =>
    `${currency.symbol} ${Math.round(n).toLocaleString()}`;

  const handleCurrencyChange = (code: string) => {
    const c = CURRENCIES.find((x) => x.code === code) ?? CURRENCIES[0];
    setState((prev) => ({
      ...prev,
      currency: c.code,
      goldPrice: String(c.goldPerGram),
      silverPrice: String(c.silverPerGram),
      fitraRate: String(c.fitraPerPerson),
    }));
  };

  const resetValues = () => {
    setState(defaultState(state.currency));
    showToast('Calculator cleared.');
  };

  const fields: { key: keyof ZakatState; label: string; hint: string }[] = [
    { key: 'cash', label: 'Cash in Hand', hint: 'Home & wallet cash' },
    { key: 'bank', label: 'Bank Balances', hint: 'Savings & checking accounts' },
    { key: 'goldGrams', label: 'Gold (in grams)', hint: '1 tola ≈ 11.66g' },
    { key: 'silverGrams', label: 'Silver (in grams)', hint: '1 tola ≈ 11.66g' },
    { key: 'investments', label: 'Shares / Crypto / Funds', hint: 'Current market value' },
    { key: 'business', label: 'Business Inventory', hint: 'Goods held for sale' },
    { key: 'receivable', label: 'Money Owed to You', hint: 'Expected to be repaid' },
    { key: 'liabilities', label: 'Debts & Bills Due', hint: 'Subtracted from total' },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 pt-5 pb-24 sm:px-6">
      <button
        type="button"
        onClick={() => navigate({ page: 'home' })}
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#52625B] hover:text-[#0F766E] cursor-pointer dark:text-[#9AA9A2] dark:hover:text-[#5EEAD4]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </button>

      <section className="rounded-3xl bg-gradient-to-br from-amber-600 via-orange-600 to-teal-700 p-6 text-white shadow-lg sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-amber-100">2.5% Annual Obligation · Multi-Currency</p>
            <h1 className="mt-1 font-display text-2xl font-semibold sm:text-4xl">
              Zakat &amp; Fitra Calculator
            </h1>
            <p className="mt-1 text-sm text-amber-50/90">
              Supports Asia &amp; Europe currencies — adjust gold/silver rates to your local market.
            </p>
          </div>
          <select
            value={state.currency}
            onChange={(e) => handleCurrencyChange(e.target.value)}
            className="h-10 rounded-xl border border-white/25 bg-white/15 px-3 text-sm font-semibold text-white backdrop-blur-md focus:outline-none [&>option]:text-[#17211D]"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Tabs */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-[#DCE3DE] bg-white p-1 dark:border-[#1E2A26] dark:bg-[#131B18]">
          <button
            type="button"
            onClick={() => setTab('zakat')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer ${
              tab === 'zakat' ? 'bg-[#0F766E] text-white' : 'text-[#52625B] dark:text-[#9AA9A2]'
            }`}
          >
            <Coins className="h-3.5 w-3.5" />
            Zakat (2.5%)
          </button>
          <button
            type="button"
            onClick={() => setTab('fitra')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer ${
              tab === 'fitra' ? 'bg-[#0F766E] text-white' : 'text-[#52625B] dark:text-[#9AA9A2]'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            Fitra / Fitrana
          </button>
        </div>
        <button
          type="button"
          onClick={resetValues}
          className="inline-flex items-center gap-1 rounded-xl border border-[#DCE3DE] bg-white px-3 py-2 text-xs font-medium text-[#52625B] hover:text-[#17211D] cursor-pointer dark:border-[#1E2A26] dark:bg-[#131B18] dark:text-[#9AA9A2]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {tab === 'zakat' ? (
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {/* Nisab Rate Card */}
            <div className="rounded-2xl border border-[#E2E7E3] bg-white p-4 dark:border-[#1E2A26] dark:bg-[#131B18]">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                  Nisab Standard &amp; Local Rates (per gram)
                </p>
                <div className="inline-flex rounded-lg border border-[#DCE3DE] p-0.5 text-[11px] dark:border-[#24322D]">
                  <button
                    type="button"
                    onClick={() => setState((s) => ({ ...s, nisabType: 'silver' }))}
                    className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                      state.nisabType === 'silver' ? 'bg-amber-600 text-white' : 'text-[#52625B] dark:text-[#9AA9A2]'
                    }`}
                  >
                    Silver
                  </button>
                  <button
                    type="button"
                    onClick={() => setState((s) => ({ ...s, nisabType: 'gold' }))}
                    className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                      state.nisabType === 'gold' ? 'bg-amber-600 text-white' : 'text-[#52625B] dark:text-[#9AA9A2]'
                    }`}
                  >
                    Gold
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-[#64746D] dark:text-[#8FA099]">Gold / gram ({currency.symbol})</label>
                  <input
                    type="number"
                    min="0"
                    value={state.goldPrice}
                    onChange={(e) => setState((s) => ({ ...s, goldPrice: e.target.value }))}
                    className="mt-1 h-10 w-full rounded-xl border border-[#DCE3DE] bg-[#FAF9F6] px-3 font-mono text-sm text-[#17211D] dark:border-[#24322D] dark:bg-[#0D1311] dark:text-[#EAF0EC]"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-[#64746D] dark:text-[#8FA099]">Silver / gram ({currency.symbol})</label>
                  <input
                    type="number"
                    min="0"
                    value={state.silverPrice}
                    onChange={(e) => setState((s) => ({ ...s, silverPrice: e.target.value }))}
                    className="mt-1 h-10 w-full rounded-xl border border-[#DCE3DE] bg-[#FAF9F6] px-3 font-mono text-sm text-[#17211D] dark:border-[#24322D] dark:bg-[#0D1311] dark:text-[#EAF0EC]"
                  />
                </div>
              </div>
            </div>

            {/* Assets Form */}
            <div className="grid gap-3 rounded-2xl border border-[#E2E7E3] bg-white p-4 sm:grid-cols-2 dark:border-[#1E2A26] dark:bg-[#131B18]">
              {fields.map((f) => (
                <div key={f.key}>
                  <label className="text-xs font-medium text-[#17211D] dark:text-[#EAF0EC]">{f.label}</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={state[f.key]}
                    onChange={(e) => setState((s) => ({ ...s, [f.key]: e.target.value }))}
                    className="mt-1 h-10 w-full rounded-xl border border-[#DCE3DE] bg-[#FAF9F6] px-3 font-mono text-sm text-[#17211D] dark:border-[#24322D] dark:bg-[#0D1311] dark:text-[#EAF0EC]"
                  />
                  <p className="mt-0.5 text-[10.5px] text-[#6A7972] dark:text-[#8A9B94]">{f.hint}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Live Summary Panel */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 rounded-3xl border border-amber-200/80 bg-gradient-to-br from-amber-50 via-white to-teal-50 p-6 shadow-sm dark:border-amber-900/40 dark:from-[#1A1B16] dark:via-[#131B18] dark:to-[#11221E]">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                Your Zakat Summary
              </p>
              <p className="mt-2 font-mono text-4xl font-bold tabular-nums text-[#0F766E] dark:text-[#5EEAD4]">
                {fmt(calc.zakatDue)}
              </p>
              <p className="mt-1 text-xs font-medium text-[#52625B] dark:text-[#9AA9A2]">
                {calc.eligible
                  ? 'Above Nisab threshold — Zakat (2.5%) is due if held for 1 lunar year.'
                  : 'Below Nisab threshold — Zakat is not obligatory right now.'}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-[#E2E7E3] pt-4 text-sm dark:border-[#24322D]">
                <div className="flex justify-between">
                  <span className="text-[#52625B] dark:text-[#9AA9A2]">Total Assets</span>
                  <span className="font-mono font-semibold tabular-nums">{fmt(calc.totalAssets)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#52625B] dark:text-[#9AA9A2]">Less Liabilities</span>
                  <span className="font-mono font-semibold tabular-nums text-rose-600 dark:text-rose-400">
                    -{fmt(calc.liabilities)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-dashed border-[#DCE3DE] pt-2 dark:border-[#24322D]">
                  <span className="font-medium">Net Zakatable Wealth</span>
                  <span className="font-mono font-bold tabular-nums">{fmt(calc.netWealth)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-[#64746D] dark:text-[#8FA099]">
                    Nisab ({state.nisabType === 'gold' ? `${GOLD_NISAB_GRAMS}g Gold` : `${SILVER_NISAB_GRAMS}g Silver`})
                  </span>
                  <span className="font-mono font-medium tabular-nums">{fmt(calc.nisabThreshold)}</span>
                </div>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-[#64746D] dark:text-[#8FA099]">
                Estimate only. Confirm local gold/silver rates and specific fiqh questions with a qualified scholar.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-3xl border border-[#E2E7E3] bg-white p-6 shadow-sm dark:border-[#1E2A26] dark:bg-[#131B18]">
          <h2 className="font-display text-xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
            Sadaqah al-Fitr (Fitra)
          </h2>
          <p className="mt-1 text-xs text-[#64746D] dark:text-[#8FA099]">
            Payable before Eid al-Fitr prayer for every member of your household.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-medium text-[#17211D] dark:text-[#EAF0EC]">Number of Family Members</label>
              <input
                type="number"
                min="1"
                value={state.familyCount}
                onChange={(e) => setState((s) => ({ ...s, familyCount: e.target.value }))}
                className="mt-1 h-11 w-full rounded-xl border border-[#DCE3DE] bg-[#FAF9F6] px-3 font-mono text-base text-[#17211D] dark:border-[#24322D] dark:bg-[#0D1311] dark:text-[#EAF0EC]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[#17211D] dark:text-[#EAF0EC]">Rate per Person ({currency.symbol})</label>
              <input
                type="number"
                min="0"
                value={state.fitraRate}
                onChange={(e) => setState((s) => ({ ...s, fitraRate: e.target.value }))}
                className="mt-1 h-11 w-full rounded-xl border border-[#DCE3DE] bg-[#FAF9F6] px-3 font-mono text-base text-[#17211D] dark:border-[#24322D] dark:bg-[#0D1311] dark:text-[#EAF0EC]"
              />
            </div>
          </div>
          <div className="mt-6 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 p-5 text-center dark:from-emerald-950/40 dark:to-teal-950/40">
            <p className="text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4]">Total Fitra Amount</p>
            <p className="mt-1 font-mono text-4xl font-bold tabular-nums text-[#17211D] dark:text-white">
              {fmt(calc.fitraDue)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
