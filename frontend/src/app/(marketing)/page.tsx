import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "ShepherdOS | Simple Church Management Software",
    description: "Simple, secure church management software for growing ministries. Manage members, track attendance, and report donations with ShepherdOS.",
};

export default function HomePage() {
    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-20 pb-24 md:pt-32 md:pb-40 bg-white">
                {/* Abstract background element */}
                <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-slate-50 rounded-full blur-3xl -z-10 opacity-60"></div>
                <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-slate-50 rounded-full blur-3xl -z-10 opacity-60"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center px-4 py-2 bg-slate-50 rounded-full text-sm font-semibold text-[#002147] mb-8 border border-slate-100 shadow-sm">
                        <span className="flex h-2 w-2 rounded-full bg-[#D4AF37] mr-2"></span>
                        Ministry management, simplified.
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-[#002147] tracking-tight mb-8 max-w-4xl mx-auto leading-[1.1]">
                        The simple, stable foundation your <span className="text-[#D4AF37]">ministry deserves.</span>
                    </h1>

                    <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
                        ShepherdOS provides a secure and approachable platform to manage your members, track attendance, and report donations. Built for churches who value structure over complexity.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
                        <Link
                            href="/register"
                            className="w-full sm:w-auto px-10 py-5 bg-[#002147] text-white rounded-full text-lg font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 hover:-translate-y-1"
                        >
                            Start 14-Day Free Trial
                        </Link>
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto px-10 py-5 bg-white text-[#002147] border-2 border-[#002147] rounded-full text-lg font-bold hover:bg-slate-50 transition-all"
                        >
                            Book a Personal Demo
                        </Link>
                    </div>

                    {/* Trust indicator highlight */}
                    <div className="mt-16 pt-12 border-t border-slate-100">
                        <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">Trusted by growing communities across the nation</p>
                        <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale">
                            {/* Placeholders for hypothetical church logos or just text-based representations */}
                            <span className="text-2xl font-bold">GRACE COMMUNITY</span>
                            <span className="text-2xl font-bold">FAITH CHAPEL</span>
                            <span className="text-2xl font-bold">HOPE CENTER</span>
                            <span className="text-2xl font-bold">UNITY MINISTRIES</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Problem Section */}
            <section className="py-24 bg-slate-50 border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <div className="aspect-square bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden p-8 flex flex-col justify-center">
                                {/* Visual representation of chaos/spreadsheets */}
                                <div className="space-y-4">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <div key={i} className={`h-12 bg-slate-50 rounded-lg flex items-center px-4 border border-dashed border-slate-200 opacity-${100 - i * 15}`}>
                                            <div className="w-4 h-4 rounded bg-slate-200 mr-4"></div>
                                            <div className="w-24 h-4 rounded bg-slate-200"></div>
                                            <div className="ml-auto w-12 h-4 rounded bg-slate-100"></div>
                                        </div>
                                    ))}
                                </div>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center p-6 bg-red-50 text-red-600 rounded-full border-2 border-red-100 shadow-xl">
                                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-4xl font-bold text-[#002147] mb-6">Ministry is about people, not paperwork.</h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                Are you still juggling spreadsheets, paper lists, and scattered notes? These manual steps steal time from your true calling.
                                Errors in data lead to broken connections, and complex software only adds to the burden.
                            </p>
                            <ul className="space-y-4 mb-8">
                                {["Eliminate manual spreadsheet management", "Stop worrying about lost data or broken links", "Free up hours for actual ministry"].map((item, idx) => (
                                    <li key={idx} className="flex items-start">
                                        <span className="flex-shrink-0 w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center mr-3 mt-1">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path></svg>
                                        </span>
                                        <span className="text-slate-600 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-lg">
                                <p className="text-[#002147] font-semibold italic">"We spent three days a month just reconciling attendance. ShepherdOS gave us that time back."</p>
                                <p className="text-slate-500 text-sm mt-2">— Pastor David, Grace Community</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Solution Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl font-bold text-[#002147] mb-4">Everything you need. Nothing you don't.</h2>
                        <p className="text-xl text-slate-500 max-w-2xl mx-auto">We’ve stripped away the corporate jargon and overwhelming dashboards.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12">
                        {[
                            {
                                title: "Simplicity First",
                                desc: "An interface designed for clarity. No training required for your volunteers or staff.",
                                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            },
                            {
                                title: "National-Grade Security",
                                desc: "Encrypted, isolated databases. Your church data is in its own secure vault.",
                                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                            },
                            {
                                title: "Supportive Partnership",
                                desc: "We aren't just a vendor. We are a supportive partner committed to your growth.",
                                icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                            }
                        ].map((feature, i) => (
                            <div key={i} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 transition-all hover:bg-white hover:shadow-2xl group">
                                <div className="w-16 h-16 bg-white text-[#D4AF37] rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-[#002147] group-hover:text-white transition-all">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-[#002147] mb-4">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3-Step Onboarding Section */}
            <section className="py-24 bg-[#002147] text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">Start your digital home in minutes.</h2>
                        <p className="text-[#D4AF37] text-lg font-medium italic">Clarity over complexity. Every step of the way.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 relative">
                        {/* Connection line for desktop */}
                        <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-0.5 bg-slate-700/50 -z-0"></div>

                        {[
                            { num: "01", title: "Create your account", body: "A simple 60-second setup to get your church started." },
                            { num: "02", title: "Import your members", body: "Use our easy template to bring your congregation home." },
                            { num: "03", title: "Start serving", body: "Manage your first service attendance in any browser." }
                        ].map((step, i) => (
                            <div key={i} className="relative z-10 text-center px-6">
                                <div className="w-20 h-20 bg-[#D4AF37] text-[#002147] rounded-full flex items-center justify-center text-3xl font-black mx-auto mb-8 shadow-xl shadow-[#000/20]">
                                    {step.num}
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                                <p className="text-slate-300 leading-relaxed font-light">{step.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Final Section */}
            <section className="py-32 bg-white relative">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-slate-50 rounded-[4rem] p-16 border border-slate-100 shadow-inner">
                    <h2 className="text-5xl font-bold text-[#002147] mb-8 leading-tight">Ready to build your <span className="text-[#D4AF37]">stable foundation?</span></h2>
                    <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto font-normal">
                        Join churches across the country who have traded administrative chaos for ShepherdOS stability.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
                        <Link
                            href="/register"
                            className="w-full sm:w-auto px-12 py-5 bg-[#D4AF37] text-[#002147] rounded-full text-xl font-bold hover:opacity-90 transition-all shadow-xl shadow-slate-200"
                        >
                            Start Free Trial
                        </Link>
                        <p className="text-slate-400 font-medium">No long-term contracts. No stress.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
