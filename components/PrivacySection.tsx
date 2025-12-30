
"use client";

import { useLanguage } from "@/components/LanguageContext";

export default function PrivacySection() {
    const { t } = useLanguage();

    return (
        <section id="privacy" className="py-32 bg-black text-white dark:bg-white dark:text-black">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
                    {t('privacy_title')}
                </h2>
                <p className="text-xl text-gray-400 dark:text-gray-600 mb-16 leading-relaxed max-w-2xl mx-auto font-light">
                    {t('privacy_desc')}
                </p>

                <div className="flex justify-center gap-16 md:gap-32">
                    <div className="text-center">
                        <div className="text-6xl font-extrabold mb-2 tracking-tighter">0</div>
                        <div className="text-sm font-bold tracking-widest uppercase text-gray-500">{t('stat_cloud')}</div>
                    </div>
                    <div className="text-center">
                        <div className="text-6xl font-extrabold mb-2 tracking-tighter">100%</div>
                        <div className="text-sm font-bold tracking-widest uppercase text-gray-500">{t('stat_offline')}</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
