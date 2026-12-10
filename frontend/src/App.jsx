import React from 'react';

import Header from './components/Header';
import EmiCalculator from './components/EmiCalculator';
import AboutCalculator from './components/AboutCalculator';

export default function App() {
  return (
    <div className="min-h-screen bg-lightgrey">
      <Header />
      <main id="home" className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-2">Calculate Your Loan EMI Easily</h1>
          <p className="text-darkgrey text-lg">Plan your monthly loan payments with our simple and accurate EMI calculator.</p>
        </section>
        <EmiCalculator />
        <AboutCalculator />
      </main>
    </div>
  );
}
