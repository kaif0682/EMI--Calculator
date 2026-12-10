import React, { useState } from 'react';
import EmiResults from './EmiResults';
import PaymentBreakdown from './PaymentBreakdown';

const DEFAULTS = {
  loanAmount: 500000,
  interestRate: 8.5,
  tenure: 5,
  tenureType: 'years',
};

function toMonths(tenure, type) {
  return type === 'years' ? tenure * 12 : tenure;
}

export default function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState(String(DEFAULTS.loanAmount));
  const [interestRate, setInterestRate] = useState(String(DEFAULTS.interestRate));
  const [tenure, setTenure] = useState(String(DEFAULTS.tenure));
  const [tenureType, setTenureType] = useState(DEFAULTS.tenureType);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    const amount = loanAmount.trim() === '' ? NaN : Number(loanAmount);
    const rate = interestRate.trim() === '' ? NaN : Number(interestRate);
    const tenureValue = tenure.trim() === '' ? NaN : Number(tenure);

    if (!Number.isFinite(amount) || amount < 1000 || amount > 100000000) {
      errs.loanAmount = 'Enter a loan amount between ₹1,000 and ₹10,00,00,000.';
    }
    if (!Number.isFinite(rate) || rate < 0 || rate > 50) {
      errs.interestRate = 'Enter an interest rate between 0% and 50%.';
    }
    const maxTenure = tenureType === 'years' ? 50 : 600;
    if (!Number.isInteger(tenureValue) || tenureValue < 1 || tenureValue > maxTenure) {
      errs.tenure = `Enter a whole number between 1 and ${maxTenure} ${tenureType}.`;
    }
    return errs;
  };

  const handleCalculate = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setLoading(true);
    setResults(null);
    try {
      const res = await fetch('/api/calculate-emi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          loan_amount: Number(loanAmount),
          annual_interest_rate: Number(interestRate),
          tenure_months: toMonths(Number(tenure), tenureType),
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        const detail = Array.isArray(data.detail)
          ? data.detail.map(issue => issue.msg).join(' ')
          : data.detail;
        setErrors({ api: detail || 'Calculation failed.' });
        return;
      }
      const data = await res.json();
      setResults(data);
    } catch (err) {
      setErrors({ api: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setLoanAmount(String(DEFAULTS.loanAmount));
    setInterestRate(String(DEFAULTS.interestRate));
    setTenure(String(DEFAULTS.tenure));
    setTenureType(DEFAULTS.tenureType);
    setResults(null);
    setErrors({});
  };

  return (
    <section className="bg-white rounded-xl shadow-lg p-6 md:flex gap-8">
      {/* Left: Input Form */}
      <form className="flex-1 space-y-4" onSubmit={handleCalculate} noValidate>
        <h2 className="text-xl font-semibold text-navy mb-2">Loan Details</h2>
        <div>
          <label className="block font-medium text-darkgrey mb-1">Loan Amount (₹)</label>
          <input
            type="number"
            min="1000"
            max="100000000"
            step="any"
            value={loanAmount}
            onChange={e => setLoanAmount(e.target.value)}
            aria-invalid={Boolean(errors.loanAmount)}
            aria-describedby={errors.loanAmount ? 'loan-amount-error' : undefined}
            className={`w-full rounded border px-3 py-2 focus:outline-blue ${errors.loanAmount ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.loanAmount && <div id="loan-amount-error" className="text-red-600 text-sm mt-1">{errors.loanAmount}</div>}
        </div>
        <div>
          <label className="block font-medium text-darkgrey mb-1">Annual Interest Rate (%)</label>
          <input
            type="number"
            min="0"
            max="50"
            step="any"
            value={interestRate}
            onChange={e => setInterestRate(e.target.value)}
            aria-invalid={Boolean(errors.interestRate)}
            aria-describedby={errors.interestRate ? 'interest-rate-error' : undefined}
            className={`w-full rounded border px-3 py-2 focus:outline-blue ${errors.interestRate ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.interestRate && <div id="interest-rate-error" className="text-red-600 text-sm mt-1">{errors.interestRate}</div>}
        </div>
        <div>
          <label className="block font-medium text-darkgrey mb-1">Loan Tenure</label>
          <div className="flex gap-2 items-center">
            <input
              type="number"
              min="1"
              max={tenureType === 'years' ? '50' : '600'}
              step="1"
              value={tenure}
              onChange={e => setTenure(e.target.value)}
              aria-invalid={Boolean(errors.tenure)}
              aria-describedby={errors.tenure ? 'tenure-error' : undefined}
              className={`w-32 rounded border px-3 py-2 focus:outline-blue ${errors.tenure ? 'border-red-500' : 'border-gray-300'}`}
            />
            <select
              value={tenureType}
              onChange={e => setTenureType(e.target.value)}
              className="rounded border px-2 py-2 bg-lightgrey border-gray-300"
            >
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
          {errors.tenure && <div id="tenure-error" className="text-red-600 text-sm mt-1">{errors.tenure}</div>}
        </div>
        <div className="flex gap-4 mt-4">
          <button
            type="submit"
            className="bg-blue text-white px-6 py-2 rounded font-semibold shadow hover:bg-navy transition"
            disabled={loading}
          >
            {loading ? 'Calculating...' : 'Calculate EMI'}
          </button>
          <button
            type="button"
            className="bg-gray-200 text-darkgrey px-6 py-2 rounded font-semibold shadow hover:bg-gray-300 transition"
            onClick={handleReset}
            disabled={loading}
          >
            Reset
          </button>
        </div>
        {errors.api && <div className="text-red-600 text-sm mt-2">{errors.api}</div>}
      </form>
      {/* Right: Results */}
      <div className="flex-1 mt-8 md:mt-0">
        {results && <EmiResults results={results} />}
        {results && <PaymentBreakdown principal={results.principal_amount} interest={results.total_interest} />}
      </div>
    </section>
  );
}
