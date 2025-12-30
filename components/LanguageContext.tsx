"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'zh-CN' | 'zh-TW' | 'en';

type Translations = {
    [key: string]: string;
};

const translations: Record<Language, Translations> = {
    'zh-CN': {
        nav_features: '核心功能',
        nav_usecases: '使用场景',
        nav_gallery: '界面预览',
        nav_download: '立即下载',
        hero_title_1: '掌控消费节奏',
        hero_title_2: '轻松管理每一笔支出',
        hero_desc: 'Pace Flow 基于“Pace”消费节奏概念，帮你实时监控每日预算。无意识超支？在这里不存在的。',
        btn_download: 'App Store 下载',
        meta_ios: 'iOS 17+',
        feat_title: '简单，却不简单',
        feat_desc: '摒弃繁杂，只保留最核心的记账体验。',
        feat_1_title: '智能每日预算',
        feat_1_desc: '根据月度预算自动计算每日可用额度。今日没花完？自动结转到明天。',
        feat_2_title: '多钱包管理',
        feat_2_desc: '生活费、零花钱、理财账户... 自由创建多个钱包，资金流向清晰可见。',
        feat_3_title: '深度统计分析',
        feat_3_desc: '直观的周/月趋势图表，洞察消费习惯，发现省钱机会。',
        feat_4_title: '账单一键导入',
        feat_4_desc: '支持微信/支付宝账单导入。智能识别交易类别，告别繁琐的手动补录。',
        feat_5_title: '极速记账',
        feat_5_desc: '支持 iOS Action Button 一键启动。3秒完成一笔记录。',
        feat_6_title: '隐私至上',
        feat_6_desc: '100% 本地存储，无需注册。你的财务隐私完全只属于你。',
        case_title: '适用多种生活方式',
        case_desc: '无论你是学生还是上班族，都能找到专属节奏。',
        case_1_badge: '学生党',
        case_1_title: '告别“月底吃土”',
        case_1_desc: '设定月度生活费，Pace Flow 将其自动拆解为每日预算。看到每日额度减少，就是最好的预警。',
        case_2_badge: '上班族',
        case_2_title: '清晰规划未来',
        case_2_desc: '收入与储蓄分离，详细报表复盘开支，让财富稳步增长。',
        gallery_title: '界面预览',
        gallery_desc: '每一个像素都经过精心打磨。',
        privacy_title: '你的数据，只属于你',
        privacy_desc: 'Pace Flow 严格遵守隐私保护原则。我们没有服务器，不收集用户数据，不强制注册账号。所有的记账数据都安全地存储在你自己的设备上。',
        stat_cloud: '云端收集',
        stat_offline: '离线可用',
        footer_slogan: '掌控消费节奏，做自己财富的主人。',
        footer_product: '产品',
        footer_support: '支持',
        link_help: '帮助中心',
        link_contact: '联系我们',
        link_privacy: '隐私政策',
        copyright: '© 2026 Pace Flow. All rights reserved.',
        /* UI & Actions */
        theme_light: '浅色模式',
        theme_dark: '深色模式',
        theme_system: '跟随系统',
        back_to_home: '返回首页',
        lang_settings: '语言设置',

        /* Privacy Headers */
        priv_updated: '最后更新：2025年12月27日',
        priv_intro_title: '1. 简介',
        priv_data_title: '2. 数据使用',
        priv_not_collect_title: '3. 我们不收集的信息',
        priv_iap_title: '4. 应用内购买',
        priv_storage_title: '5. 本地存储与安全',
        priv_delete_title: '6. 数据删除',
        priv_kids_title: '7. 儿童隐私',
        priv_changes_title: '8. 政策变更',
        priv_contact_title: '9. 联系我们',
        priv_thanks: '感谢您信任 Pace Flow 管理您的财务。',

        /* Support Page */
        support_title: '支持中心',
        support_subtitle: '我们在这里帮助您掌控您的节奏。',
        support_doc_title: '使用文档',
        support_doc_desc: '浏览我们详细的指南，了解如何使用多钱包、预算结转等功能。',
        coming_soon: '即将推出',
        support_contact_desc: '有具体问题或发现了 bug？直接给我们的支持团队发邮件。'
    },
    'zh-TW': {
        nav_features: '核心功能',
        nav_usecases: '使用場景',
        nav_gallery: '介面預覽',
        nav_download: '立即下載',
        hero_title_1: '掌控消費節奏',
        hero_title_2: '輕鬆管理每一筆支出',
        hero_desc: 'Pace Flow 基於“Pace”消費節奏概念，幫你實時監控每日預算。無意識超支？在這裡不存在的。',
        btn_download: 'App Store 下載',
        meta_ios: 'iOS 17+',
        feat_title: '簡單，卻不簡單',
        feat_desc: '摒棄繁雜，只保留最核心的記賬體驗。',
        feat_1_title: '智能每日預算',
        feat_1_desc: '根據月度預算自動計算每日可用額度。今日沒花完？自動結轉到明天。',
        feat_2_title: '多錢包管理',
        feat_2_desc: '生活費、零花錢、理財賬戶... 自由創建多個錢包，資金流向清晰可見。',
        feat_3_title: '深度統計分析',
        feat_3_desc: '直觀的週/月趨勢圖表，洞察消費習慣，發現省錢機會。',
        feat_4_title: '賬單一鍵導入',
        feat_4_desc: '支持微信/支付寶賬單導入。智能識別交易類別，告別繁瑣的手動補錄。',
        feat_5_title: '極速記賬',
        feat_5_desc: '支持 iOS Action Button 一鍵啟動。3秒完成一筆記錄。',
        feat_6_title: '隱私至上',
        feat_6_desc: '100% 本地存儲，無需註冊。你的財務隱私完全只屬於你。',
        case_title: '適用多種生活方式',
        case_desc: '無論你是學生還是上班族，都能找到專屬節奏。',
        case_1_badge: '學生黨',
        case_1_title: '告別“月底吃土”',
        case_1_desc: '設定月度生活費，Pace Flow 將其自動拆解為每日預算。看到每日額度減少，就是最好的預警。',
        case_2_badge: '上班族',
        case_2_title: '清晰規劃未來',
        case_2_desc: '收入與儲蓄分離，詳細報表複盤開支，讓財富穩步增長。',
        gallery_title: '介面預覽',
        gallery_desc: '每一個像素都經過精心打磨。',
        privacy_title: '你的數據，只屬於你',
        privacy_desc: 'Pace Flow 嚴格遵守隱私保護原則。我們沒有服務器，不收集用戶數據，不強制註冊賬號。所有的記賬數據都安全地存儲在你自己的設備上。',
        stat_cloud: '雲端收集',
        stat_offline: '離線可用',
        footer_slogan: '掌控消費節奏，做自己財富的主人。',
        footer_product: '產品',
        footer_support: '支持',
        link_help: '幫助中心',
        link_contact: '聯繫我們',
        link_privacy: '隱私政策',
        copyright: '© 2026 Pace Flow. All rights reserved.',
        /* UI & Actions */
        theme_light: '淺色模式',
        theme_dark: '深色模式',
        theme_system: '跟隨系統',
        back_to_home: '返回首頁',
        lang_settings: '語言設置',

        /* Privacy Headers */
        priv_updated: '最後更新：2025年12月27日',
        priv_intro_title: '1. 簡介',
        priv_data_title: '2. 數據使用',
        priv_not_collect_title: '3. 我們不收集的信息',
        priv_iap_title: '4. 應用內購買',
        priv_storage_title: '5. 本地存儲與安全',
        priv_delete_title: '6. 數據刪除',
        priv_kids_title: '7. 兒童隱私',
        priv_changes_title: '8. 政策變更',
        priv_contact_title: '9. 聯繫我們',
        priv_thanks: '感謝您信任 Pace Flow 管理您的財務。',

        /* Support Page */
        support_title: '支持中心',
        support_subtitle: '我們在這裡幫助您掌控您的節奏。',
        support_doc_title: '使用文檔',
        support_doc_desc: '瀏覽我們詳細的指南，瞭解如何使用多錢包、預算結轉等功能。',
        coming_soon: '即將推出',
        support_contact_desc: '有具體問題或發現了 bug？直接給我們的支持團隊發郵件。'
    },
    'en': {
        nav_features: 'Features',
        nav_usecases: 'Use Cases',
        nav_gallery: 'Gallery',
        nav_download: 'Download',
        hero_title_1: 'Master Your Pace',
        hero_title_2: 'Track Every Expense with Ease',
        hero_desc: 'Pace Flow helps you monitor your daily budget in real-time based on the "Pace" concept. Unconscious overspending? Not here.',
        btn_download: 'Download on App Store',
        meta_ios: 'iOS 17+',
        feat_title: 'Simple, Yet Powerful',
        feat_desc: 'Stripped of complexity, keeping only the core expense tracking experience.',
        feat_1_title: 'Smart Daily Budget',
        feat_1_desc: 'Automatically calculates daily allowance based on monthly budget. Unspent today? Rolls over to tomorrow.',
        feat_2_title: 'Multi-Wallet Management',
        feat_2_desc: 'Living expenses, pocket money, savings... Create multiple wallets to see clear fund flows.',
        feat_3_title: 'Deep Statistical Analysis',
        feat_3_desc: 'Intuitive weekly/monthly trend charts to gain insights into spending habits and find saving opportunities.',
        feat_4_title: 'One-Click Import',
        feat_4_desc: 'Supports WeChat/Alipay bill import. Smartly identifies transaction categories, saying goodbye to manual entry.',
        feat_5_title: 'Fast Tracking',
        feat_5_desc: 'Supports iOS Action Button one-click launch. Record a transaction in 3 seconds.',
        feat_6_title: 'Privacy First',
        feat_6_desc: '100% local storage, no registration required. Your financial privacy belongs only to you.',
        case_title: 'Fits Any Lifestyle',
        case_desc: 'Whether you are a student or a professional, find your own pace.',
        case_1_badge: 'Students',
        case_1_title: 'No More "Broke by Month-End"',
        case_1_desc: 'Set a monthly allowance, and Pace Flow breaks it down into a daily budget. Seeing the daily limit drop is the best warning.',
        case_2_badge: 'Professionals',
        case_2_title: 'Plan Your Future Clearly',
        case_2_desc: 'Separate income from savings, review expenses with detailed reports, and grow your wealth steadily.',
        gallery_title: 'Interface Preview',
        gallery_desc: 'Every pixel is polished to perfection.',
        privacy_title: 'Your Data, Yours Alone',
        privacy_desc: 'Pace Flow strictly adheres to privacy principles. We have no servers, collect no user data, and require no account. All data is stored safely on your device.',
        stat_cloud: 'Cloud Collection',
        stat_offline: 'Offline Available',
        footer_slogan: 'Master your spending pace, be the master of your wealth.',
        footer_product: 'Product',
        footer_support: 'Support',
        link_help: 'Help Center',
        link_contact: 'Contact Us',
        link_privacy: 'Privacy Policy',
        copyright: '© 2026 Pace Flow. All rights reserved.',
        /* UI & Actions */
        theme_light: 'Light Mode',
        theme_dark: 'Dark Mode',
        theme_system: 'System',
        back_to_home: 'Back to Home',
        lang_settings: 'Language',

        /* Privacy Headers */
        priv_updated: 'Last updated: December 27, 2025',
        priv_intro_title: '1. Introduction',
        priv_data_title: '2. Data Usage',
        priv_not_collect_title: '3. Information We Do NOT Collect',
        priv_iap_title: '4. In-App Purchases',
        priv_storage_title: '5. Local Storage & Security',
        priv_delete_title: '6. Data Deletion',
        priv_kids_title: '7. Children\'s Privacy',
        priv_changes_title: '8. Changes to This Policy',
        priv_contact_title: '9. Contact Us',
        priv_thanks: 'Thank you for trusting Pace Flow with your financial management.',

        /* Support Page */
        support_title: 'Support Center',
        support_subtitle: 'We are here to help you master your pace.',
        support_doc_title: 'Documentation',
        support_doc_desc: 'Browse our detailed guides to learn how to use features like Multi-Wallet, Budget Rollover, and more.',
        coming_soon: 'Coming Soon',
        support_contact_desc: 'Have a specific question or found a bug? Email our support team directly.'
    }
};

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>('zh-CN');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Auto-detect language
        const userLang = navigator.language.toLowerCase();
        if (userLang.includes('zh-hk') || userLang.includes('zh-tw')) {
            setLanguage('zh-TW');
        } else if (userLang.includes('zh')) {
            setLanguage('zh-CN');
        } else {
            setLanguage('en');
        }
    }, []);

    const t = (key: string) => {
        return translations[language][key] || key;
    };

    if (!mounted) {
        // Optional: return null or a loader if strict consistency is needed, 
        // but for SEO we want to render content. 
        // We will render with default language to avoid context missing error.
        // We just skip the specific 'mounted' check that removes the provider.
    }

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
            {/* Prevent flash of wrong language content by hiding querying elements until mounted? 
                No, for SEO we render default. 
                Hydration mismatch might occur, we can suppress it on specific text if needed, 
                or just accept it. To fix hydration mismatch properly requires 
                rendering nothing until mounted OR using the same default as server. 
            */}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
