import React from 'react';

export default function Header() {
  return (
    <header className="bg-navy text-white shadow-md">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
        <div className="font-bold text-xl tracking-wide">EMI Calculator</div>
        <ul className="flex gap-6 text-base font-medium">
          <li><a href="#home" className="hover:text-blue transition">Home</a></li>
          <li><a href="#about" className="hover:text-blue transition">About Calculator</a></li>
        </ul>
      </nav>
    </header>
  );
}
