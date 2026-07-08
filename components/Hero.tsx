
"use client";

import { useLanguage } from "@/components/LanguageContext";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { getAppStoreUrl } from "@/components/appStoreLinks";

export default function Hero() {
    const { t, language } = useLanguage();
    // Define images for both modes
    const getHeroImages = () => {
        const isCN = language === 'zh-CN' || language === 'zh-TW';
        return {
            light: isCN ? "/cn-assets/1HomePage1-LightMode.webp" : "/en-assets/1HomeView2-LightMode.webp",
            dark: isCN ? "/cn-assets/1HomePage2-DarkMode.webp" : "/en-assets/1Homeview-darkmode.webp"
        };
    };

    const heroImages = getHeroImages();
    const appStoreUrl = getAppStoreUrl(language);

    return (
        <section id="home" className="relative pt-32 pb-16 lg:pt-48 lg:pb-32 overflow-hidden bg-grid-pattern">
            {/* Ambient Glow */}
            <div className="ambient-glow"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="lg:grid lg:grid-cols-12 items-center">

                    {/* Text Content */}
                    <div className="lg:col-span-6 text-center lg:text-left mb-20 lg:mb-0 relative z-10 animate-fade-in-up">
                        <h1 className="text-4xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight text-black dark:text-white leading-[0.95] mb-8 text-balance">
                            <span>{t('hero_title_1')}</span><br />
                            <span className="text-slate-400 dark:text-slate-500">{t('hero_title_2')}</span>
                        </h1>

                        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal mb-10 text-balance">
                            {t('hero_desc')}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-black dark:bg-white dark:text-black font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 border-2 border-transparent hover:border-gray-900 dark:hover:border-white shadow-xl hover:shadow-2xl hover:-translate-y-1">
                                <svg className="w-6 h-6 mr-2 -ml-1" viewBox="0 0 384 512" fill="currentColor">
                                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-11.4 69.5-34.3z" />
                                </svg>
                                {t('btn_download')}
                            </a>
                            <div className="flex items-center space-x-4 pl-4 text-sm font-medium text-slate-500">
                                <span className="flex items-center">
                                    <CheckCircle2 className="w-4 h-4 mr-1 text-slate-400" />
                                    {t('meta_ios')}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Phone Mockup */}
                    <div className="lg:col-span-6 relative flex justify-center lg:justify-end lg:-ml-32 perspective-1000 z-0">
                        <div className="transform rotate-[-6deg] hover:rotate-0 transition-transform duration-700 ease-out animate-float">
                            <div className="device-frame mx-auto max-w-[340px] shadow-2xl bg-black rounded-[32px] overflow-hidden relative">
                                <Image
                                    src={heroImages.light}
                                    alt="Hero App Screenshot Light"
                                    width={340}
                                    height={700}
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="w-full h-auto object-contain rounded-[32px] dark:hidden block"
                                />
                                <Image
                                    src={heroImages.dark}
                                    alt="Hero App Screenshot Dark"
                                    width={340}
                                    height={700}
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="w-full h-auto object-contain rounded-[32px] hidden dark:block"
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
