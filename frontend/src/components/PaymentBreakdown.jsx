import React from 'react';

function formatINR(num) {
  return num.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
}

export default function PaymentBreakdown({ principal, interest }) {
  const total = principal + interest;
  const principalPercent = total ? (principal / total) * 100 : 0;
  const interestPercent = total ? (interest / total) * 100 : 0;

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h4 className="text-md font-semibold text-navy mb-4">Payment Breakdown</h4>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <div className="relative w-28 h-28 shrink-0">
          {/* Donut chart using SVG */}
          <svg width="112" height="112" viewBox="0 0 36 36" role="img" aria-label={`Principal is ${principalPercent.toFixed(1)}% and interest is ${interestPercent.toFixed(1)}% of total payment`}>
            <circle cx="18" cy="18" r="16" fill="#F8FAFC" />
            <circle
              cx="18" cy="18" r="16"
              fill="none"
              stroke="#16A34A"
              strokeWidth="4"
              strokeDasharray={`${principalPercent} ${100 - principalPercent}`}
              strokeDashoffset="25"
            />
            <circle
              cx="18" cy="18" r="16"
              fill="none"
              stroke="#2563EB"
              strokeWidth="4"
              strokeDasharray={`${interestPercent} ${100 - interestPercent}`}
              strokeDashoffset={25 + principalPercent}
            />
          </svg>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-green"></span>
            <span className="text-darkgrey">Principal</span>
            <span className="font-semibold">{formatINR(principal)}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-blue"></span>
            <span className="text-darkgrey">Interest</span>
            <span className="font-semibold">{formatINR(interest)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
