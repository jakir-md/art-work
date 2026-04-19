"use client";
import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="fixed top-0 w-full z-50 rounded-none border-none bg-stone-50/80 dark:bg-stone-900/80 glass-nav flex justify-between items-center px-8 md:px-16 py-8 shadow-sm dark:shadow-none transition-colors duration-300">
      <Link href="/" className="text-2xl font-serif tracking-[0.2em] uppercase font-light text-stone-900 dark:text-stone-50">
        The Monolith
      </Link>
      <div className="hidden md:flex gap-12 font-serif tracking-widest uppercase text-xs md:text-sm">
        <Link href="/archive" className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-50 transition-all duration-300">
          Gallery
        </Link>
        <Link href="/archive" className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-50 transition-all duration-300">
          Exhibitions
        </Link>
        <Link href="/archive" className="text-amber-800 dark:text-amber-500 font-medium border-b border-amber-800 dark:border-amber-500 hover:opacity-70 transition-opacity">
          Archive
        </Link>
        <Link href="#" className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-50 transition-all duration-300">
          Studio
        </Link>
        <Link href="#" className="text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-50 transition-all duration-300">
          Inquire
        </Link>
      </div>
      <div className="flex items-center gap-4">
        <button className="material-symbols-outlined text-stone-800 dark:text-stone-200 scale-100 active:scale-95 transition-transform">
          menu
        </button>
      </div>
    </nav>
  );
}
