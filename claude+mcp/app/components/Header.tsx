"use client";

import Link from "next/link";
import { useTheme } from "../contexts/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 w-full bg-white dark:bg-gray-900 z-50 shadow-sm transition-colors">
      <div className="max-w-[1920px] mx-auto px-[300px] py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-500 rounded-lg"></div>
              <span className="text-2xl font-semibold text-gray-900 dark:text-white">Brooklyn</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-0">
            <Link href="#home" className="px-6 py-3 text-base text-gray-900 dark:text-gray-100 hover:text-primary-500 dark:hover:text-primary-500 transition-colors">
              Home
            </Link>
            <Link href="#about" className="px-6 py-3 text-base text-gray-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-500 transition-colors">
              About
            </Link>
            <Link href="#process" className="px-6 py-3 text-base text-gray-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-500 transition-colors">
              Process
            </Link>
            <Link href="#portfolio" className="px-6 py-3 text-base text-gray-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-500 transition-colors">
              Portfolio
            </Link>
            <Link href="#blog" className="px-6 py-3 text-base text-gray-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-500 transition-colors">
              Blog
            </Link>
            <Link href="#services" className="px-6 py-3 text-base text-gray-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-500 transition-colors">
              Services
            </Link>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="ml-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {theme === "light" ? (
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>

            <button className="ml-3 px-6 py-3 bg-primary-500 text-white text-base font-medium rounded-lg hover:bg-primary-900 transition-colors">
              Contact Us
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
