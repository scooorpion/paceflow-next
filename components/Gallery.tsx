
"use client";

import { useLanguage } from "@/components/LanguageContext";
import FadeIn from "@/components/FadeIn";
import Image from "next/image";

export default function Gallery() {
    const { t, language } = useLanguage();

    const getImages = () => {
        const isCN = language === 'zh-CN' || language === 'zh-TW';
        const prefix = isCN ? '/cn-assets' : '/en-assets';

        // Define images for both modes
        const items = [
            {
                light: isCN ? "/cn-assets/1HomePage2-LightMode.webp" : "/en-assets/1HomeView2-LightMode.webp",
                dark: isCN ? "/cn-assets/1HomePage2-DarkMode.webp" : "/en-assets/1Homeview-darkmode.webp"
            },
            {
                light: isCN ? "/cn-assets/2WalletPage-LightMode.webp" : "/en-assets/2WalletView-Lightmode.webp",
                dark: isCN ? "/cn-assets/2Wallet-darkmode.webp" : "/en-assets/2Wallet-darkmode.webp"
            },
            {
                light: isCN ? "/cn-assets/3History-LightMode.webp" : "/en-assets/3History-lightmode.webp",
                dark: isCN ? "/cn-assets/3History-DarkMode.webp" : "/en-assets/3History-darkmode.webp"
            },
            {
                light: isCN ? "/cn-assets/4Stats-LightMode.webp" : "/en-assets/4Stats-lightmode.webp",
                dark: isCN ? "/cn-assets/4Stats-DarkMode.webp" : "/en-assets/4Stats-darkmode.webp"
            }
        ];
        return items;
    };

    const images = getImages();

    return (
        <section id="gallery" className="py-20 md:py-32 bg-white dark:bg-black overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 md:mb-24">
                    <FadeIn delay={0.1}>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 tracking-tight">
                            {t('gallery_title')}
                        </h2>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-normal">
                            {t('gallery_desc')}
                        </p>
                    </FadeIn>
                </div>

                <div className="flex md:grid md:grid-cols-4 overflow-x-auto md:overflow-visible gap-6 md:gap-8 pb-16 snap-x snap-mandatory no-scrollbar items-start px-4 md:px-0">
                    {images.map((item, idx) => (
                        <div key={idx} className="flex-none snap-center transform hover:-translate-y-4 transition-transform duration-500 flex justify-center w-[80vw] md:w-auto">
                            <div className="device-frame w-full shadow-2xl bg-black rounded-[32px] overflow-hidden relative">
                                <Image
                                    src={item.light}
                                    alt={`Gallery Light ${idx}`}
                                    width={280}
                                    height={600}
                                    sizes="(max-width: 768px) 80vw, (max-width: 1200px) 25vw, 20vw"
                                    className="w-full h-auto object-contain rounded-[32px] dark:hidden block"
                                />
                                <Image
                                    src={item.dark}
                                    alt={`Gallery Dark ${idx}`}
                                    width={280}
                                    height={600}
                                    sizes="(max-width: 768px) 80vw, (max-width: 1200px) 25vw, 20vw"
                                    className="w-full h-auto object-contain rounded-[32px] hidden dark:block"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
