import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Features | ShepherdOS Church Management",
    description: "Explore the features of ShepherdOS: Member management, attendance tracking, secure donation reporting, and more.",
};

export default function FeaturesPage() {
    const features = [
        {
            title: "Member Management",
            benefit: "Your congregation, clearly organized.",
            desc: "Deep member profiles with contact history, family grouping, and custom notes. Search and find anyone in seconds. ShepherdOS ensures your records are always high-fidelity and easily accessible.",
            points: ["Family unit tracking", "Custom member notes", "Quick search & filtering"],
            icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
        },
        {
            title: "Attendance Tracking",
            benefit: "Understand your reach.",
            desc: "Track attendance for weekly services, small groups, and special events. View trends over time to see how your community is growing and identify where care is needed most.",
            points: ["Service-by-service tracking", "Historical attendance trends", "Mobile-friendly check-in"],
            icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
        },
        {
            title: "Donation Tracking",
            benefit: "Financial transparency you can trust.",
            desc: "Log every contribution with precision. ShepherdOS provides a secure log for all financial actions, ensuring your records are audit-ready and transparent.",
            points: ["Secure financial logging", "Year-end statement generation", "Fund-based reporting"],
            icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M12 11V7m0 0a2 2 0 100 4m0 0a2 2 0 100-4m0 4v4m0 0a2 2 0 100-4m0 0a2 2 0 100 4"></path></svg>
        },
        {
            title: "Role-Based Access",
            benefit: "Security through simplicity.",
            desc: "Give your team the access they need, and nothing they don't. Separate permissions for admins, finance managers, and volunteers prevent accidental changes and keep data secure.",
            points: ["Granular permissions", "Separate finance access", "Secure volunteer logins"],
            icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
        }
    ];

    return (
        <div className="bg-white">
            {/* Header */}
            <section className="pt-20 pb-20 bg-[#002147] text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Built for the work of <span className="text-[#D4AF37]">ministry.</span></h1>
                    <p className="text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
                        Every feature in ShepherdOS is designed to reduce administrative friction and provide a stable foundation for your church family to flourish.
                    </p>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-32">
                        {features.map((feature, idx) => (
                            <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-16 items-center`}>
                                <div className="md:w-1/2">
                                    <div className="inline-flex items-center px-3 py-1 bg-slate-50 text-[#D4AF37] rounded-full text-sm font-bold mb-6 border border-slate-100 uppercase tracking-widest">
                                        {feature.title}
                                    </div>
                                    <h2 className="text-4xl font-bold text-[#002147] mb-6">{feature.benefit}</h2>
                                    <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                        {feature.desc}
                                    </p>
                                    <ul className="space-y-4">
                                        {feature.points.map((point, pIdx) => (
                                            <li key={pIdx} className="flex items-center text-slate-700 font-medium">
                                                <span className="w-6 h-6 bg-[#002147] text-[#D4AF37] rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                                </span>
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="md:w-1/2 w-full">
                                    <div className="aspect-[4/3] bg-slate-50 rounded-[3rem] p-12 border border-slate-100 shadow-inner flex items-center justify-center relative group">
                                        <div className="absolute inset-0 bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-[3rem] blur-2xl -z-10"></div>
                                        <div className="w-32 h-32 bg-white text-[#002147] rounded-3xl shadow-xl flex items-center justify-center">
                                            <div className="scale-[2] text-[#D4AF37]">
                                                {feature.icon}
                                            </div>
                                        </div>
                                        {/* Abstract UI placeholder */}
                                        <div className="absolute bottom-8 left-8 right-8 h-20 bg-white/80 backdrop-blur rounded-2xl border border-slate-100 shadow-lg flex items-center px-6">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 mr-4"></div>
                                            <div className="space-y-2">
                                                <div className="w-32 h-3 rounded bg-slate-200"></div>
                                                <div className="w-20 h-2 rounded bg-slate-100"></div>
                                            </div>
                                            <div className="ml-auto w-16 h-8 rounded-lg bg-slate-50"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold text-[#002147] mb-8">Ready to see these features in action?</h2>
                    <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
                        <Link
                            href="/signup"
                            className="px-10 py-5 bg-[#002147] text-white rounded-full text-lg font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
                        >
                            Start Free Trial
                        </Link>
                        <Link
                            href="/contact"
                            className="px-10 py-5 bg-white text-[#002147] border-2 border-[#002147] rounded-full text-lg font-bold hover:bg-slate-50 transition-all"
                        >
                            Request a Guided Tour
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
