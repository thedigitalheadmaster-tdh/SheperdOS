import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | Our Mission at ShepherdOS",
    description: "The story behind ShepherdOS: Our mission to simplify church administration and provide a stable foundation for ministry.",
};

export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="pt-20 pb-24 bg-slate-50 border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h1 className="text-4xl md:text-6xl font-bold text-[#002147] mb-8 leading-tight">
                                Empowering ministries through <span className="text-[#D4AF37]">stability.</span>
                            </h1>
                            <p className="text-xl text-slate-600 leading-relaxed font-light">
                                ShepherdOS was born out of a simple observation: most church software is either too expensive or too complicated.
                                We saw pastors and admins struggling with tools built for corporations, not congregations.
                            </p>
                        </div>
                        <div className="relative">
                            <div className="aspect-[4/5] bg-[#002147] rounded-[4rem] overflow-hidden shadow-2xl relative">
                                {/* Abstract graphic or simple placeholder representation */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                                    <span className="text-white text-9xl font-black">S</span>
                                </div>
                                <div className="absolute bottom-12 left-12 right-12 p-8 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20">
                                    <p className="text-white font-medium italic">"We believe the best tools are the ones that disappear, letting you focus on the people in front of you."</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Story Content */}
            <section className="py-24">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="prose prose-slate prose-lg">
                        <h2 className="text-3xl font-bold text-[#002147] mb-8">A mission-driven approach.</h2>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            In 2025, we set out to build a platform that didn't require an IT department to operate.
                            We wanted to provide a "national-grade" infrastructure for the neighborhood church—giving them the
                            same security and stability as the largest networks, but with the simplicity of a personal notebook.
                        </p>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            Our commitment is to clarity and transparency. From our pricing to our technical architecture,
                            we avoid the "corporate fluff" that often muddies the water of ministry tools.
                        </p>

                        <h3 className="text-2xl font-bold text-[#002147] mt-12 mb-6">Our Core Values</h3>
                        <ul className="space-y-6 list-none p-0">
                            <li className="flex items-start">
                                <div className="w-12 h-12 bg-slate-50 text-[#D4AF37] rounded-xl flex items-center justify-center mr-6 flex-shrink-0 border border-slate-100 font-bold">01</div>
                                <div>
                                    <h4 className="text-xl font-bold text-[#002147] mb-2">Clarity over Complexity</h4>
                                    <p className="text-slate-500">If a volunteer can't learn it in 5 minutes, it's too complicated. We design for simplicity.</p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <div className="w-12 h-12 bg-slate-50 text-[#D4AF37] rounded-xl flex items-center justify-center mr-6 flex-shrink-0 border border-slate-100 font-bold">02</div>
                                <div>
                                    <h4 className="text-xl font-bold text-[#002147] mb-2">Integrity of Data</h4>
                                    <p className="text-slate-500">Your congregation's data is a trust. We guard it with the highest national-grade standards.</p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <div className="w-12 h-12 bg-slate-50 text-[#D4AF37] rounded-xl flex items-center justify-center mr-6 flex-shrink-0 border border-slate-100 font-bold">03</div>
                                <div>
                                    <h4 className="text-xl font-bold text-[#002147] mb-2">Supportive Partnership</h4>
                                    <p className="text-slate-500">We don't just sell software; we support ministries. Your mission is our metric for success.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-24 bg-slate-50 text-center">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-[#002147] mb-8">Join the journey.</h2>
                    <Link
                        href="/signup"
                        className="px-10 py-5 bg-[#002147] text-white rounded-full text-lg font-bold hover:bg-slate-800 transition-all inline-block shadow-xl shadow-slate-200"
                    >
                        Start Your Free Trial
                    </Link>
                </div>
            </section>
        </div>
    );
}
