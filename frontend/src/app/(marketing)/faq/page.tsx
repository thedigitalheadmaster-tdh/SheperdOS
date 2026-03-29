import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Frequently Asked Questions | ShepherdOS Help",
    description: "Find answers to common questions about ShepherdOS security, data ownership, free trials, and more.",
};

export default function FAQPage() {
    const faqs = [
        {
            q: "How secure is our data?",
            a: "We use bank-grade encryption and isolated databases for every church. Your data is housed in its own secure digital vault, physically and logically separated from other ministries."
        },
        {
            q: "Who owns our data?",
            a: "You do. Entirely. ShepherdOS is a service provider, and we make no claim of ownership over your member records or financial data. You can export your data at any time."
        },
        {
            q: "Can we export our data?",
            a: "Yes. You have full control over your data. You can export your entire member directory and financial history into standard CSV formats at any time from your settings panel."
        },
        {
            q: "Is there a free trial?",
            a: "Absolutely. We offer a 14-day, full-access free trial for every new church. No credit card is required to start, giving you plenty of time to explore the platform with zero risk."
        },
        {
            q: "What happens if we cancel?",
            a: "If you decide to cancel, your data remains available for export for 30 days. After that period, we securely purge your database from our systems per our privacy policy."
        },
        {
            q: "Do you offer onboarding support?",
            a: "Yes. Every Growth and Network plan includes a guided onboarding session. Even on the Starter plan, our support team is available via email to help you get your data imported correctly."
        },
        {
            q: "Is this suitable for large churches?",
            a: "While our primary focus is churches with 50-500 members, our 'Network Plan' is designed to scale nationally for multi-campus ministries and large church networks."
        },
        {
            q: "Can we manage multiple campuses?",
            a: "Yes. Our Network Plan supports multi-tenant/multi-campus logic, allowing you to manage several branches from a single administrative login while keeping their financial records distinct."
        }
    ];

    return (
        <div className="bg-white">
            {/* Header */}
            <section className="pt-20 pb-16 bg-slate-50 border-b border-slate-100 text-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-6xl font-bold text-[#002147] mb-6">Common <span className="text-[#D4AF37]">Questions.</span></h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto">
                        Everything you need to know about getting started with ShepherdOS.
                    </p>
                </div>
            </section>

            {/* FAQ Grid */}
            <section className="py-24">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-6">
                        {faqs.map((faq, idx) => (
                            <details
                                key={idx}
                                className="group bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all open:shadow-lg open:border-[#D4AF37]/20"
                            >
                                <summary className="flex items-center justify-between cursor-pointer list-none">
                                    <h3 className="text-xl font-bold text-[#002147] pr-8">{faq.q}</h3>
                                    <span className="flex-shrink-0 text-[#D4AF37] transition-transform group-open:rotate-180">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                    </span>
                                </summary>
                                <div className="mt-6 pt-6 border-t border-slate-50">
                                    <p className="text-slate-600 leading-relaxed font-normal">{faq.a}</p>
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-24 bg-slate-50 text-center">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold text-[#002147] mb-6">Didn't find your answer?</h2>
                    <Link
                        href="/contact"
                        className="text-[#002147] font-bold border-b-2 border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all py-1"
                    >
                        Contact our support team
                    </Link>
                </div>
            </section>
        </div>
    );
}
