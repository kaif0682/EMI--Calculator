import React from 'react';

function formatINR(num) {
  return num.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
}

export default function EmiResults({ results }) {
  return (
    <div className="bg-lightgrey rounded-xl shadow p-6 mb-6">
      <h3 className="text-lg font-semibold text-navy mb-4">Results</h3>
      <div className="flex flex-col gap-3">
        <div>
          <span className="text-darkgrey">Monthly EMI</span>
          <div className="text-3xl font-bold text-blue mt-1">{formatINR(results.monthly_emi)}</div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div className="min-w-0">
            <span className="text-darkgrey">Principal Amount</span>
            <div className="font-semibold text-navy">{formatINR(results.principal_amount)}</div>
          </div>
          <div className="min-w-0">
            <span className="text-darkgrey">Total Interest</span>
            <div className="font-semibold text-navy">{formatINR(results.total_interest)}</div>
          </div>
          <div className="min-w-0 sm:col-span-2">
            <span className="text-darkgrey">Total Payment</span>
            <div className="font-semibold text-navy">{formatINR(results.total_payment)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
