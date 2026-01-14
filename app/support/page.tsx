
"use client";

import Link from "next/link";
import { ArrowLeft, Mail, Book, MoveUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";

export default function SupportPage() {
    const { t } = useLanguage();

    return (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 mt-16">
            <Link href="/" className="inline-flex items-center text-sm font-semibold mb-8 hover:underline text-indigo-600 dark:text-indigo-400">
                <ArrowLeft className="w-4 h-4 mr-2" /> {t('back_to_home')}
            </Link>

            <article className="prose prose-lg dark:prose-invert mx-auto relative z-10">
                <div className="mb-12 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-black dark:text-white mb-4">{t('support_title')}</h1>
                    <p className="text-slate-500 dark:text-slate-400">{t('support_subtitle')}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800">
                        <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center mb-6">
                            <Book className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">{t('support_doc_title')}</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-6">
                            {t('support_doc_desc')}
                        </p>
                        <Link href="/docs" className="inline-flex items-center text-indigo-600 dark:text-indigo-400 font-bold hover:underline group">
                            {t('btn_view_doc')}
                            <MoveUpRight className="w-4 h-4 ml-1 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </Link>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-xl flex items-center justify-center mb-6">
                            <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">{t('link_contact')}</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-6">
                            {t('support_contact_desc')}
                        </p>
                        <a href="mailto:scooomaker@outlook.com" className="inline-flex items-center text-blue-600 dark:text-blue-400 font-bold hover:underline">
                            scooomaker@outlook.com
                        </a>
                    </div>
                </div>
            </article>
        </main>
    );
}
