"use client";
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-stone-200 dark:bg-stone-950 flex flex-col md:flex-row justify-between items-center px-8 md:px-16 py-12 gap-8 text-stone-700 dark:text-stone-300 font-sans text-xs tracking-widest uppercase mt-auto">
      <div className="font-serif text-lg text-stone-900 dark:text-stone-50 tracking-[0.2em]">The Monolith</div>
      <div className="flex flex-wrap justify-center gap-8">
        <Link href="#" className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-200">Instagram</Link>
        <Link href="#" className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-200">Artsy</Link>
        <Link href="#" className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-200">Newsletter</Link>
        <Link href="#" className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors duration-200">Contact</Link>
      </div>
      <div className="text-[10px] opacity-60">
        © {new Date().getFullYear()} The Monolith Gallery. All Rights Reserved.
      </div>
    </footer>
  );
}
