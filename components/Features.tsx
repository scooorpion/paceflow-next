
"use client";

import { useLanguage } from "@/components/LanguageContext";
import { Wallet, PieChart, Activity, Shield, Zap, Receipt } from "lucide-react";

import FadeIn from "@/components/FadeIn";

export default function Features() {
    const { t } = useLanguage();

    const features = [
        {
            icon: <Activity className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />,
            title: t('feat_1_title'),
            desc: t('feat_1_desc')
        },
        {
            icon: <Wallet className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />,
            title: t('feat_2_title'),
            desc: t('feat_2_desc')
        },
        {
            icon: <PieChart className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />,
            title: t('feat_3_title'),
            desc: t('feat_3_desc')
        },
        {
            icon: <Receipt className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />,
            title: t('feat_4_title'),
            desc: t('feat_4_desc')
        },
        {
            icon: <Zap className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />,
            title: t('feat_5_title'),
            desc: t('feat_5_desc')
        },
        {
            icon: <Shield className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />,
            title: t('feat_6_title'),
            desc: t('feat_6_desc')
        }
    ];

    return (
        <section id="features" className="py-20 md:py-32 relative overflow-hidden">
            {/* Gradient Blobs Background */}
            <div className="blob-cont">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16 md:mb-24">
                    <FadeIn delay={0.1}>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 tracking-tight">
                            {t('feat_title')}
                        </h2>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-normal">
                            {t('feat_desc')}
                        </p>
                    </FadeIn>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {features.map((feat, idx) => (
                        <FadeIn key={idx} delay={0.1 + (idx * 0.1)} className="h-full">
                            <div className="liquid-glass p-8 rounded-[32px] hover:scale-[1.02] transition-all duration-300 group h-full">
                                <div className="w-14 h-14 rounded-2xl bg-white/50 dark:bg-black/20 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform backdrop-blur-sm">
                                    {feat.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-black dark:text-white mb-3 tracking-tight">{feat.title}</h3>
                                <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{feat.desc}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
