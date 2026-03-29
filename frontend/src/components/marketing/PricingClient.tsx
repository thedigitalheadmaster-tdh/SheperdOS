"use client";

import { useState } from "react";
import Link from "next/link";

export default function PricingClient() {
    const [isAnnual, setIsAnnual] = useState(true);

    const plans = [
        {
            name: "Starter Plan",
            price: isAnnual ? "350" : "291.66",
            desc: "Perfect for growing plants and small congregations.",
            features: ["Up to 100 members", "Attendance tracking", "Basic reporting", "Email support"],
            cta: "Start Free Trial",
            highlight: false
        },
        {
            name: "Growth Plan",
            price: isAnnual ? "699" : "582.50",
            desc: "Full access to all reporting and tracking features.",
            features: ["Up to 500 members", "Financial reporting", "Role-based access", "Priority support", "Audit logs"],
            cta: "Start Free Trial",
            highlight: true
        },
        {
            name: "Network Plan",
            price: "Custom",
            desc: "National-grade scalability for church networks.",
            features: ["Unlimited members", "Multi-campus management", "Dedicated support", "Custom integrations", "SLA guarantee"],
            cta: "Talk to Sales",
            highlight: false
        }
    ];

    return (
        <>
            {/* Header with toggle */}
            <section className="pt-20 pb-16 bg-slate-50 border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-[#002147] mb-6">Simple, transparent <span className="text-[#D4AF37]">pricing.</span></h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12">
                        No hidden fees. No long-term contracts. Just a stable platform for your ministry.
                    </p>

                    {/* Toggle */}
                    <div className="flex items-center justify-center space-x-4">
                        <span className={`text-sm font-bold ${!isAnnual ? 'text-[#002147]' : 'text-slate-400'}`}>Monthly</span>
                        <button
                            onClick={() => setIsAnnual(!isAnnual)}
                            className="relative w-16 h-8 bg-slate-200 rounded-full transition-colors focus:outline-none"
                        >
                            <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-sm transition-transform ${isAnnual ? 'translate-x-8' : ''}`}></div>
                        </button>
                        <span className={`text-sm font-bold ${isAnnual ? 'text-[#002147]' : 'text-slate-400'}`}>
                            Annual <span className="ml-1 text-[#D4AF37]">(2 Months Free)</span>
                        </span>
                    </div>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8">
                        {plans.map((plan, idx) => (
                            <div
                                key={idx}
                                className={`flex flex-col p-10 rounded-[3rem] border-2 transition-all ${plan.highlight ? 'border-[#D4AF37] bg-white shadow-2xl scale-105 relative z-10' : 'border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl'}`}
                            >
                                {plan.highlight && (
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#D4AF37] text-[#002147] px-6 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest shadow-lg">
                                        Recommended
                                    </div>
                                )}
                                <div className="mb-8">
                                    <h3 className="text-2xl font-bold text-[#002147] mb-2">{plan.name}</h3>
                                    <p className="text-slate-500 text-sm">{plan.desc}</p>
                                </div>

                                <div className="mb-10 flex items-baseline">
                                    {plan.price !== "Custom" && <span className="text-2xl font-bold text-[#002147] mr-1">R</span>}
                                    <span className="text-5xl font-black text-[#002147] tracking-tighter">{plan.price}</span>
                                    {plan.price !== "Custom" && <span className="text-slate-400 ml-2 font-medium">/mo</span>}
                                </div>

                                <ul className="space-y-4 mb-12 flex-grow">
                                    {plan.features.map((feat, fIdx) => (
                                        <li key={fIdx} className="flex items-start text-slate-700 font-medium">
                                            <svg className="w-5 h-5 text-[#D4AF37] mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                            {feat}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href={plan.name === "Network Plan" ? "/contact" : "/signup"}
                                    className={`w-full py-5 rounded-full text-center text-lg font-bold transition-all ${plan.highlight ? 'bg-[#002147] text-white shadow-xl shadow-slate-200 hover:bg-slate-800' : 'bg-white text-[#002147] border-2 border-[#002147] hover:bg-slate-50'}`}
                                >
                                    {plan.cta}
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
