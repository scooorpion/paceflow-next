
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function ClientDocs({ content }: { content: string }) {
    const { t } = useLanguage();

    return (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 mt-16">
            <Link href="/support" className="inline-flex items-center text-sm font-semibold mb-8 hover:underline text-indigo-600 dark:text-indigo-400">
                <ArrowLeft className="w-4 h-4 mr-2" /> {t('support_title')}
            </Link>

            <article className="prose prose-lg dark:prose-invert mx-auto relative z-10 max-w-none
                [&_h1]:text-slate-900 [&_h1]:dark:text-white
                [&_h2]:text-slate-900 [&_h2]:dark:text-white
                [&_h3]:text-slate-900 [&_h3]:dark:text-white
                [&_p]:text-slate-600 [&_p]:dark:text-slate-300
                [&_li]:text-slate-600 [&_li]:dark:text-slate-300
                [&_strong]:text-slate-900 [&_strong]:dark:text-white
                [&_code]:text-indigo-600 [&_code]:dark:text-indigo-400
                [&_pre]:bg-slate-900 [&_pre]:dark:bg-slate-800">
                <h1 className="text-4xl font-extrabold tracking-tight text-black dark:text-white mb-8 border-b pb-4">{t('docs_title')}</h1>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {content}
                </ReactMarkdown>
            </article>
        </main>
    );
}
