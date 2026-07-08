
"use client";

import { X } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";

export default function PrivacyPage() {
    const { t } = useLanguage();

    return (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 mt-16">

            <article className="prose prose-lg dark:prose-invert mx-auto relative z-10">
                <div className="mb-12">
                    <h1 className="text-4xl font-extrabold tracking-tight text-black dark:text-white mb-4">Privacy Policy</h1>
                    <p className="text-slate-500 dark:text-slate-400">{t('priv_updated')}</p>
                </div>

                <div className="space-y-12 text-slate-600 dark:text-slate-300">
                    <section>
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">{t('priv_intro_title')}</h2>
                        <p className="mb-4">
                            Welcome to Pace Flow (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your privacy.
                            Pace Flow is an offline-first application — we operate no developer servers and do not
                            collect your budgeting data. Your budgeting data is stored on your device.
                        </p>
                        <p>
                            Some optional features require an internet connection, including in-app purchases via Apple
                            StoreKit, opening external links, reverse geocoding for currency suggestion, and exchange-rate
                            updates from a third-party exchange-rate provider. This website also uses Google Analytics
                            to understand aggregate website traffic.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">{t('priv_data_title')}</h2>
                        <p className="mb-4">
                            Pace Flow does not collect, transmit, or store your budgeting data on developer servers.
                            Transaction records, budgets, wallets, notes, and amounts stay on your device. Here&apos;s how
                            the app uses data:
                        </p>

                        <div className="space-y-6">
                            <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-2xl border border-gray-100 dark:border-white/10">
                                <h3 className="font-bold text-black dark:text-white mb-2">Approximate Location (Optional)</h3>
                                <ul className="list-disc pl-5 space-y-1 text-sm">
                                    <li><strong>Purpose:</strong> Detect your local currency when adding transactions</li>
                                    <li><strong>How it works:</strong> Used once in real-time, then immediately discarded</li>
                                    <li><strong>Storage:</strong> Not stored by us</li>
                                    <li><strong>Network:</strong> Apple may process location for reverse geocoding to determine your region; we do not send it to our servers (we have none)</li>
                                    <li><strong>Control:</strong> You can enable or disable this in Settings anytime</li>
                                </ul>
                            </div>

                            <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-2xl border border-gray-100 dark:border-white/10">
                                <h3 className="font-bold text-black dark:text-white mb-2">Exchange Rate Requests</h3>
                                <ul className="list-disc pl-5 space-y-1 text-sm">
                                    <li><strong>Purpose:</strong> Keep currency conversion rates current</li>
                                    <li><strong>How it works:</strong> The app may request exchange rates from a third-party exchange-rate provider</li>
                                    <li><strong>Data sent:</strong> Currency codes required for the rate request, such as base CNY and supported quote currencies</li>
                                    <li><strong>Data not sent:</strong> Your transactions, budgets, wallet names, notes, amounts, or account data</li>
                                    <li><strong>Fallback:</strong> If the request fails, Pace Flow uses locally cached or built-in exchange rates</li>
                                </ul>
                            </div>

                            <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-2xl border border-gray-100 dark:border-white/10">
                                <h3 className="font-bold text-black dark:text-white mb-2">Website Analytics</h3>
                                <ul className="list-disc pl-5 space-y-1 text-sm">
                                    <li><strong>Purpose:</strong> Understand aggregate traffic and usage of this website</li>
                                    <li><strong>Provider:</strong> Google Analytics</li>
                                    <li><strong>Data sent:</strong> Standard website analytics signals, such as page views, browser/device information, approximate location, and referral information</li>
                                    <li><strong>Data not sent:</strong> Your transactions, budgets, wallet names, notes, amounts, or account data</li>
                                    <li><strong>Control:</strong> You can use browser settings, content blockers, or Google&apos;s analytics opt-out tools to limit analytics</li>
                                </ul>
                            </div>

                            <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-2xl border border-gray-100 dark:border-white/10">
                                <h3 className="font-bold text-black dark:text-white mb-2">Transaction Records</h3>
                                <ul className="list-disc pl-5 space-y-1 text-sm">
                                    <li><strong>Purpose:</strong> Store your expense and income records</li>
                                    <li><strong>Storage:</strong> Stored 100% locally on your device using Apple&apos;s secure frameworks</li>
                                    <li><strong>Network:</strong> NEVER uploaded anywhere — we have no servers to upload to</li>
                                    <li><strong>Control:</strong> Delete the app to permanently remove all data</li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">{t('priv_not_collect_title')}</h2>
                        <p className="mb-4">We want to be clear about what we do not collect:</p>
                        <ul className="grid sm:grid-cols-2 gap-3">
                            <li className="flex items-center text-red-500 dark:text-red-400 font-medium">
                                <X className="w-5 h-5 mr-2" />
                                No account registration or login required
                            </li>
                            <li className="flex items-center text-red-500 dark:text-red-400 font-medium">
                                <X className="w-5 h-5 mr-2" />
                                No email addresses or personal identifiers
                            </li>
                            <li className="flex items-center text-red-500 dark:text-red-400 font-medium">
                                <X className="w-5 h-5 mr-2" />
                                No credit card numbers or payment details
                            </li>
                            <li className="flex items-center text-red-500 dark:text-red-400 font-medium">
                                <X className="w-5 h-5 mr-2" />
                                No in-app usage analytics or budgeting activity tracking
                            </li>
                            <li className="flex items-center text-red-500 dark:text-red-400 font-medium">
                                <X className="w-5 h-5 mr-2" />
                                No budgeting data shared with third parties
                            </li>
                            <li className="flex items-center text-red-500 dark:text-red-400 font-medium">
                                <X className="w-5 h-5 mr-2" />
                                No cloud sync or server uploads
                            </li>
                            <li className="flex items-center text-red-500 dark:text-red-400 font-medium">
                                <X className="w-5 h-5 mr-2" />
                                No internet connection required for core budgeting features
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">{t('priv_iap_title')}</h2>
                        <p>
                            Pace Flow offers optional in-app purchases (subscriptions and lifetime access). All payment
                            processing is handled entirely by Apple through the App Store. We do not have access to your
                            payment information, credit card details, or billing address. For information about how Apple
                            handles your payment data, please refer to Apple&apos;s Privacy Policy.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">{t('priv_storage_title')}</h2>
                        <p className="mb-4">
                            All your data is stored locally on your device using Apple&apos;s secure data storage frameworks
                            (SwiftData). Your data is protected by your device&apos;s built-in security features, including Face
                            ID, Touch ID, or passcode protection.
                        </p>
                        <p className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-xl text-indigo-800 dark:text-indigo-200 font-medium border border-indigo-100 dark:border-indigo-800">
                            Because Pace Flow has no developer servers, we do not receive your budgeting data. Optional
                            Apple services (for example, StoreKit purchases or reverse geocoding) may make network
                            connections to Apple. Exchange-rate updates may make network connections to a third-party
                            exchange-rate provider. Website visits may make network connections to Google Analytics.
                            These requests do not include your budgeting data, but the service provider and its
                            infrastructure may process standard network information needed to serve the request, such as
                            IP address, request time, and request metadata.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">{t('priv_delete_title')}</h2>
                        <p className="mb-4">Since all data is stored locally on your device:</p>
                        <ul className="list-disc pl-5 space-y-2 mb-4">
                            <li>To delete all data: Simply delete the Pace Flow app from your device</li>
                            <li>To delete specific records: Use the app&apos;s built-in delete function</li>
                        </ul>
                        <p>
                            We do not retain any copies of your data, so once deleted from your device, it is permanently
                            gone.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">{t('priv_kids_title')}</h2>
                        <p>
                            Pace Flow does not collect any personal information from any users, including children. Since
                            the app does not require accounts or collect personal data, it is safe for users of all ages.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">{t('priv_changes_title')}</h2>
                        <p>
                            We may update this Privacy Policy from time to time. Any changes will be reflected with an
                            updated &quot;Last updated&quot; date at the top of this policy. We encourage you to review this policy
                            periodically.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-black dark:text-white mb-4">{t('priv_contact_title')}</h2>
                        <p>
                            If you have any questions about this Privacy Policy or our privacy practices, please contact us
                            at: <a href="mailto:scooomaker@outlook.com" className="text-indigo-600 dark:text-indigo-400 hover:underline font-bold">scooomaker@outlook.com</a>
                        </p>
                    </section>

                    <section className="mt-16 pt-8 border-t border-gray-100 dark:border-gray-800 text-center">
                        <p className="font-medium text-black dark:text-white">{t('priv_thanks')}</p>
                    </section>
                </div>
            </article>
        </main>
    );
}
