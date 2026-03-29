import PricingClient from "@/components/marketing/PricingClient";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Pricing | Affordable Church Software",
    description: "Affordable and transparent pricing for churches of all sizes. No hidden fees, no long-term contracts.",
};

export default function PricingPage() {
    return (
        <div className="bg-white">
            <PricingClient />

            {/* Assurance Section (Static) */}
            <section className="py-24 bg-slate-50 border-t border-slate-100 text-center">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-[#002147] mb-6">Risk-free commitment to your mission.</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: "14-Day Free Trial", icon: "✓" },
                            { label: "No Credit Card", icon: "✓" },
                            { label: "Cancel Anytime", icon: "✓" },
                            { label: "Full Data Export", icon: "✓" }
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div className="w-10 h-10 bg-white text-[#D4AF37] rounded-full border border-slate-200 flex items-center justify-center font-bold text-xl mb-3 shadow-sm">
                                    {item.icon}
                                </div>
                                <span className="text-slate-600 font-semibold text-sm">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
