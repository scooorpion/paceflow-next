
"use client";

import { useLanguage } from "@/components/LanguageContext";
import FadeIn from "@/components/FadeIn";
import Image from "next/image";

export default function UseCases() {
    const { t, language } = useLanguage();

    const getImages = (caseNum: 1 | 2) => {
        const isCN = language === 'zh-CN' || language === 'zh-TW';
        if (caseNum === 1) {
            return {
                light: isCN ? "/cn-assets/1HomePage2-LightMode.webp" : "/en-assets/1HomeView-LightMode-studentmode.webp",
                dark: isCN ? "/cn-assets/1HomePage2-DarkMode.webp" : "/en-assets/1Homeview-darkmode.webp"
            };
        } else {
            return {
                light: isCN ? "/cn-assets/4Stats2-LightMode.webp" : "/en-assets/1HomeView-lightmode-incomemode.webp",
                dark: isCN ? "/cn-assets/4Stats-DarkMode.webp" : "/en-assets/4Stats-darkmode.webp"
            };
        }
    };

    const case1Images = getImages(1);
    const case2Images = getImages(2);

    return (
        <section id="use-cases" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 md:mb-20">
                    <FadeIn delay={0.1}>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 tracking-tight">
                            {t('case_title')}
                        </h2>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-normal">
                            {t('case_desc')}
                        </p>
                    </FadeIn>
                </div>

                <div className="space-y-24 md:space-y-32">
                    {/* Case 1 */}
                    <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
                        <div className="w-full md:w-1/2 flex justify-center order-2 md:order-1">
                            <FadeIn direction="right" className="w-full flex justify-center">
                                <div className="transform rotate-[-3deg] hover:rotate-0 transition-transform duration-500 max-w-[280px] md:max-w-[320px] w-full">
                                    <div className="device-frame shadow-2xl bg-black rounded-[32px] overflow-hidden relative">
                                        <Image
                                            src={case1Images.light}
                                            alt="Use Case 1 Light"
                                            width={320} height={680}
                                            className="w-full h-auto object-contain dark:hidden block"
                                        />
                                        <Image
                                            src={case1Images.dark}
                                            alt="Use Case 1 Dark"
                                            width={320} height={680}
                                            className="w-full h-auto object-contain hidden dark:block"
                                        />
                                    </div>
                                </div>
                            </FadeIn>
                        </div>
                        <div className="w-full md:w-1/2 space-y-6 md:space-y-8 text-center md:text-left order-1 md:order-2">
                            <FadeIn direction="left">
                                <div className="inline-flex items-center px-5 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-bold text-sm tracking-wide uppercase mb-6">
                                    {t('case_1_badge')}
                                </div>
                                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black dark:text-white tracking-tight mb-4">
                                    {t('case_1_title')}
                                </h3>
                                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {t('case_1_desc')}
                                </p>
                            </FadeIn>
                        </div>
                    </div>

                    {/* Case 2 */}
                    <div className="flex flex-col md:flex-row-reverse items-center gap-12 md:gap-16">
                        <div className="w-full md:w-1/2 flex justify-center order-2 md:order-1">
                            <FadeIn direction="left" className="w-full flex justify-center">
                                <div className="transform rotate-[3deg] hover:rotate-0 transition-transform duration-500 max-w-[280px] md:max-w-[320px] w-full">
                                    <div className="device-frame shadow-2xl bg-black rounded-[32px] overflow-hidden relative">
                                        <Image
                                            src={case2Images.light}
                                            alt="Use Case 2 Light"
                                            width={320} height={680}
                                            className="w-full h-auto object-contain dark:hidden block"
                                        />
                                        <Image
                                            src={case2Images.dark}
                                            alt="Use Case 2 Dark"
                                            width={320} height={680}
                                            className="w-full h-auto object-contain hidden dark:block"
                                        />
                                    </div>
                                </div>
                            </FadeIn>
                        </div>
                        <div className="w-full md:w-1/2 space-y-6 md:space-y-8 text-center md:text-left order-1 md:order-2">
                            <FadeIn direction="right">
                                <div className="inline-flex items-center px-5 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-bold text-sm tracking-wide uppercase mb-6">
                                    {t('case_2_badge')}
                                </div>
                                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black dark:text-white tracking-tight mb-4">
                                    {t('case_2_title')}
                                </h3>
                                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {t('case_2_desc')}
                                </p>
                            </FadeIn>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
