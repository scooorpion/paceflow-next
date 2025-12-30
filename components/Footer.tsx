
"use client";

import { useLanguage } from "@/components/LanguageContext";
import Link from "next/link";

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-white dark:bg-black text-slate-900 dark:text-white py-20 border-t border-gray-100 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-2xl font-bold text-black dark:text-white tracking-tight">Pace Flow</Link>
                        <p className="mt-4 text-slate-500 dark:text-slate-400 text-sm">
                            {t('footer_slogan')}
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6">{t('footer_product')}</h3>
                        <ul className="space-y-4 text-slate-500 dark:text-slate-400 text-sm font-medium">
                            <li><a href="#features" className="hover:text-black dark:hover:text-white transition-colors">{t('nav_features')}</a></li>
                            <li><a href="#gallery" className="hover:text-black dark:hover:text-white transition-colors">{t('nav_gallery')}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6">{t('footer_support')}</h3>
                        <ul className="space-y-4 text-slate-500 dark:text-slate-400 text-sm font-medium">
                            {/* In a real Next.js app, these would be Link components to actual pages */}
                            <li><Link href="/support" className="hover:text-black dark:hover:text-white transition-colors">{t('link_help')}</Link></li>
                            <li><Link href="/support" className="hover:text-black dark:hover:text-white transition-colors">{t('link_contact')}</Link></li>
                            <li><Link href="/privacy" className="hover:text-black dark:hover:text-white transition-colors">{t('link_privacy')}</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-800 pt-8 flex justify-center text-sm text-slate-400">
                    <p>{t('copyright')}</p>
                </div>
            </div>
        </footer>
    );
}
