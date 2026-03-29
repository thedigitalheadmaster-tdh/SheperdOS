import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Security & Data Protection | ShepherdOS",
    description: "Learn how ShepherdOS uses data isolation and bank-grade encryption to keep your church records safe.",
};

export default function SecurityPage() {
    const pillars = [
        {
            title: "Data Isolation",
            desc: "Your church data lives in its own 'digital vault,' physically and logically separated from other ministries. We never mix databases, preventing cross-tenant access entirely.",
            icon: <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
        },
        {
            title: "Bank-Grade Encryption",
            desc: "Every password, financial record, and sensitive detail is encrypted with industry-standard protocols. Your data is unreadable to anyone without the proper authority.",
            icon: <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
        },
        {
            title: "Secure National Hosting",
            desc: "Hosted on premium, Tier-1 data centers with 24/7 monitoring. We maintain 99.9% uptime targets to ensure your ministry never stops.",
            icon: <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
        },
        {
            title: "Daily Backups",
            desc: "Your records are backed up every single day. In the unlikely event of a system failure, we can restore your church's foundation within hours.",
            icon: <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
        },
        {
            title: "Role-Based Permissions",
            desc: "Control exactly who can see and edit financial data. Audit logs track every administrative action, providing a transparent trail for your finance team.",
            icon: <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
        },
        {
            title: "Financial Auditing",
            desc: "Every donation entry and adjustment is permanently logged. Financial transparency isn't just a feature; it's a pillar of our platform.",
            icon: <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
        }
    ];

    return (
        <div className="bg-white">
            {/* Header */}
            <section className="pt-20 pb-20 bg-slate-50 border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center px-4 py-2 bg-[#002147]/10 rounded-full text-sm font-bold text-[#002147] mb-8 uppercase tracking-widest">
                        National-Grade Protection
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-[#002147] mb-6">Security you can <span className="text-[#D4AF37]">trust.</span></h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        We treat your church data with the same reverence and integrity you provide your congregation. Safe. Secure. Stable.
                    </p>
                </div>
            </section>

            {/* Pillars Grid */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {pillars.map((pillar, idx) => (
                            <div key={idx} className="p-10 bg-white rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                                <div className="w-20 h-20 bg-slate-50 text-[#D4AF37] rounded-3xl flex items-center justify-center mb-8">
                                    {pillar.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-[#002147] mb-4">{pillar.title}</h3>
                                <p className="text-slate-600 leading-relaxed font-normal">{pillar.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Reassurance Callout */}
            <section className="py-24 bg-[#002147] text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="p-12 border-2 border-dashed border-slate-600 rounded-[3rem]">
                        <h2 className="text-3xl font-bold mb-6 italic">"Your data is never for sale. It belongs to your ministry."</h2>
                        <p className="text-slate-300 text-lg font-light max-w-2xl mx-auto">
                            We are a service provider, not a data broker. Our business model is founded on transparent subscription pricing, not the exploitation of church records.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-white text-center">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-[#002147] mb-8">Have specific security questions?</h2>
                    <Link
                        href="/contact"
                        className="px-10 py-5 bg-[#002147] text-white rounded-full text-lg font-bold hover:bg-slate-800 transition-all inline-block"
                    >
                        Speak with our Security Team
                    </Link>
                </div>
            </section>
        </div>
    );
}
