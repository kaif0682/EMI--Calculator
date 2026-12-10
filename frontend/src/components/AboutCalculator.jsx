import React from 'react';

export default function AboutCalculator() {
  return (
    <section id="about" className="max-w-2xl mx-auto mt-12 bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold text-navy mb-2">About This EMI Calculator</h2>
      <p className="text-darkgrey mb-2">This EMI calculator helps you plan your loan repayments by providing accurate monthly EMI, total interest, and total payment calculations. Enter your loan details and get instant results with a professional, easy-to-use interface.</p>
      <ul className="list-disc ml-6 text-darkgrey">
        <li>Supports both years and months for tenure</li>
        <li>Handles zero-interest and edge cases</li>
        <li>Responsive and accessible design</li>
        <li>No data is stored or shared</li>
      </ul>
    </section>
  );
}
