"use client";

import { useLanguage } from "@/components/LanguageContext";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Globe, X } from "lucide-react";
import clsx from "clsx";

export default function Navbar() {
    const { language, setLanguage, t } = useLanguage();
    const [mounted, setMounted] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    const toggleLanguage = (lang: 'zh-CN' | 'zh-TW' | 'en') => {
        setLanguage(lang);
        setIsLangMenuOpen(false);
        setIsMobileMenuOpen(false); // Close mobile menu if open
    };

    return (
        <nav className="fixed top-0 left-0 right-0 w-full z-50 bg-white/80 dark:bg-black/70 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="text-xl font-bold text-black dark:text-white tracking-tight">
                            Pace Flow
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="/#features" className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors">{t('nav_features')}</a>
                        <a href="/#use-cases" className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors">{t('nav_usecases')}</a>
                        {/* Note: changed href to /#gallery to support navigation from other pages */}
                        <a href="/#gallery" className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors">{t('nav_gallery')}</a>

                        {/* Language Toggle */}
                        <div className="relative group">
                            <button
                                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                                className="p-2 text-slate-500 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors focus:outline-none"
                            >
                                <Globe className="w-5 h-5" />
                            </button>

                            {isLangMenuOpen && (
                                <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                                    <button onClick={() => toggleLanguage('zh-CN')} className={clsx("block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800", language === 'zh-CN' ? "text-indigo-600 dark:text-indigo-400 font-bold" : "text-slate-600 dark:text-slate-300")}>简体中文</button>
                                    <button onClick={() => toggleLanguage('zh-TW')} className={clsx("block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800", language === 'zh-TW' ? "text-indigo-600 dark:text-indigo-400 font-bold" : "text-slate-600 dark:text-slate-300")}>繁體中文</button>
                                    <button onClick={() => toggleLanguage('en')} className={clsx("block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800", language === 'en' ? "text-indigo-600 dark:text-indigo-400 font-bold" : "text-slate-600 dark:text-slate-300")}>English</button>
                                </div>
                            )}
                        </div>

                        <a href="https://apps.apple.com/us/app/pace-flow/id6756962228" target="_blank" rel="noopener noreferrer" className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-transform transform hover:scale-105">
                            {t('nav_download')}
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-900 dark:text-white p-2">
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 absolute w-full shadow-2xl animate-in slide-in-from-top-5">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        <a href="/#features" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-gray-800">{t('nav_features')}</a>
                        <a href="/#use-cases" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-gray-800">{t('nav_usecases')}</a>
                        <a href="/#gallery" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 rounded-lg text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-gray-800">{t('nav_gallery')}</a>

                        <div className="py-2 border-t border-gray-100 dark:border-gray-800 mt-2">
                            <p className="px-3 text-xs text-slate-400 uppercase tracking-wider mb-2">{t('lang_settings')}</p>
                            <div className="flex gap-2 px-3">
                                <button onClick={() => toggleLanguage('zh-CN')} className={clsx("px-3 py-1 rounded-md text-sm border", language === 'zh-CN' ? "bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-300" : "border-transparent text-slate-600 dark:text-slate-400")}>简</button>
                                <button onClick={() => toggleLanguage('zh-TW')} className={clsx("px-3 py-1 rounded-md text-sm border", language === 'zh-TW' ? "bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-300" : "border-transparent text-slate-600 dark:text-slate-400")}>繁</button>
                                <button onClick={() => toggleLanguage('en')} className={clsx("px-3 py-1 rounded-md text-sm border", language === 'en' ? "bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-300" : "border-transparent text-slate-600 dark:text-slate-400")}>EN</button>
                            </div>
                        </div>

                        <a href="https://apps.apple.com/us/app/pace-flow/id6756962228" target="_blank" rel="noopener noreferrer" className="block px-3 py-3 mt-4 text-center rounded-lg text-base font-bold bg-indigo-600 text-white">
                            {t('nav_download')}
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
