export const copy = {
    ja: {
        footer_support: 'サポート', link_contact: 'お問い合わせ',
        link_privacy: 'プライバシーポリシー', docs_title: '使い方ガイド',
        support_title: 'サポート',
        support_doc_desc: '財布の使い分けや毎日の予算設定について、手順を確認できます。',
        support_contact_desc: 'ご質問や不具合のご報告は、メールでお寄せください。'
    },
    'zh-CN': {
        footer_support: '支持',
        link_contact: '联系我们',
        link_privacy: '隐私政策',
        priv_updated: '最后更新：2026年12月24日',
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
        support_title: '支持中心',
        support_subtitle: '我们在这里帮助您掌控您的节奏。',
        support_doc_title: '使用文档',
        support_doc_desc: '浏览我们详细的指南，了解如何使用多钱包、自定义每日预算等功能。',
        support_contact_desc: '有具体问题或发现了 bug？直接给我们的支持团队发邮件。',
        docs_title: '使用文档'
    },
    'zh-TW': {
        footer_support: '支持',
        link_contact: '聯繫我們',
        link_privacy: '隱私政策',
        priv_updated: '最後更新：2026年12月24日',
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
        support_title: '支持中心',
        support_subtitle: '我們在這裡幫助您掌控您的節奏。',
        support_doc_title: '使用文檔',
        support_doc_desc: '瀏覽我們詳細的指南，瞭解如何使用多錢包、自定義每日預算等功能。',
        support_contact_desc: '有具體問題或發現了 bug？直接給我們的支持團隊發郵件。',
        docs_title: '使用文檔'
    },
    'en': {
        footer_support: 'Support',
        link_contact: 'Contact Us',
        link_privacy: 'Privacy Policy',
        priv_updated: 'Last updated: December 24, 2026',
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
        support_title: 'Support Center',
        support_subtitle: 'We are here to help you master your pace.',
        support_doc_title: 'Documentation',
        support_doc_desc: 'Browse our detailed guides to learn how to use features like Multi-Wallet, Custom Daily Budget, and more.',
        support_contact_desc: 'Have a specific question or found a bug? Email our support team directly.',
        docs_title: 'Documentation'
    }
};
export type Locale = keyof typeof copy;
export const home = {
  ja: {
    features:'機能', download:'ダウンロード', guide:'ガイド', contact:'サポート',
    title:'今日はあといくら？', lead:'毎月の予算を、1日ずつに。', sub:'記録するたびに、今日の残りがわかります。',
    cta:'App Store で入手', explore:'使い方を見る', heading:'今日から、今月の振り返りまで。',
    items:[
      ['今日の予算','今日の予算から使った金額を引いた残りが、アプリを開くとすぐにわかります。'],
      ['通貨別の財布','生活費、旅行、貯金を別々に管理。財布ごとに通貨を選べます。'],
      ['月ごとの推移','先月の同じ時期と比べて、いつから支出が変わったかをグラフで確認できます。'],
      ['支出の内訳','食費や交通費、買い物の割合と、財布ごとの支出を確認できます。']
    ]
  },
  'zh-CN': {
    features:'功能', download:'下载', guide:'使用指南', contact:'联系支持',
    title:'今天还能花多少？', lead:'把月预算分到每一天。', sub:'记一笔，就知道今天还剩多少。',
    cta:'App Store 下载', explore:'看看怎么用', heading:'从今天，到整个月。',
    items:[
      ['每日预算','今天的预算是 120 元，午餐花了 48 元。打开 Pace Flow，最先看到的就是剩下的 72 元。'],
      ['多币种钱包','日常开销、旅行和储蓄分开记。每个钱包可以用不同的货币。'],
      ['月度趋势','和上个月同期比一比，再沿着曲线看看，支出从哪天开始有了变化。'],
      ['支出分类','看看餐饮、购物和交通各占多少，再按钱包查看支出。']
    ]
  },
  'zh-TW': {
    features:'功能', download:'下載', guide:'使用指南', contact:'聯絡支援',
    title:'今天還能花多少？', lead:'把每月預算分到每一天。', sub:'記一筆，就知道今天還剩多少。',
    cta:'App Store 下載', explore:'看看怎麼用', heading:'從今天，到整個月。',
    items:[
      ['每日預算','今天的預算是 120 元，午餐花了 48 元。打開 Pace Flow，最先看到的就是剩下的 72 元。'],
      ['多幣別錢包','日常開銷、旅行和儲蓄分開記。每個錢包都能選用不同的幣別。'],
      ['每月趨勢','和上個月同期比一比，再沿著曲線看看，支出從哪天開始有了變化。'],
      ['支出分類','看看餐飲、購物和交通各佔多少，再按錢包查看支出。']
    ]
  },
  en: {
    features:'Features', download:'Download', guide:'Guide', contact:'Support',
    title:'What’s left today?', lead:'Turn your monthly budget into a daily amount.', sub:'See what’s left after each purchase.',
    cta:'Get on the App Store', explore:'How it works', heading:'From today to month end.',
    items:[
      ['Daily budget','Start with ¥120 and spend ¥48 on lunch. Open Pace Flow and the first number you see is the ¥72 left for today.'],
      ['Multi-currency wallets','Keep everyday spending, travel and savings separate. Choose a currency for each wallet.'],
      ['Monthly trends','Compare spending with the same period last month. Follow the curves to see when your spending changed.'],
      ['Spending by category','See how much went to food, shopping and transport, then check spending by wallet.']
    ]
  }
};
