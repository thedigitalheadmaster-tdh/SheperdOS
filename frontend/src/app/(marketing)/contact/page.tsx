import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us | ShepherdOS Support",
    description: "Have questions? Want a guided tour? Our team is ready to help your church find its digital home.",
};

export default function ContactPage() {
    return (
        <div className="bg-white">
            {/* Header */}
            <section className="pt-20 pb-20 bg-slate-50 border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-[#002147] mb-6">We’re here to support <span className="text-[#D4AF37]">your mission.</span></h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        Have questions? Want a guided tour? Our team is ready to help your church find its digital home.
                    </p>
                </div>
            </section>

            {/* Contact Grid */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16">
                        {/* Form Placeholder / Messaging */}
                        <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-2xl relative overflow-hidden">
                            {/* Abstract gold dot patterns */}
                            <div className="absolute top-8 right-8 w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center opacity-40">
                                <div className="w-12 h-12 border-2 border-[#D4AF37] rounded-full border-dashed animate-spin-slow"></div>
                            </div>

                            <h2 className="text-3xl font-bold text-[#002147] mb-8">Request a Personal Demo</h2>
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-[#002147] mb-2">Church Name</label>
                                    <div className="w-full h-14 bg-slate-50 rounded-2xl border border-slate-100"></div>
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-[#002147] mb-2">First Name</label>
                                        <div className="w-full h-14 bg-slate-50 rounded-2xl border border-slate-100"></div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-[#002147] mb-2">Last Name</label>
                                        <div className="w-full h-14 bg-slate-50 rounded-2xl border border-slate-100"></div>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-[#002147] mb-2">Work Email</label>
                                    <div className="w-full h-14 bg-slate-50 rounded-2xl border border-slate-100"></div>
                                </div>
                                <button className="w-full py-5 bg-[#002147] text-white rounded-full text-lg font-bold shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all">
                                    Schedule My Tour
                                </button>
                                <p className="text-center text-slate-400 text-sm font-medium italic pt-4">"No sales pressure. Just a conversation about your needs."</p>
                            </div>
                        </div>

                        {/* Support Info */}
                        <div className="flex flex-col justify-center">
                            <div className="space-y-12">
                                <div>
                                    <h3 className="text-2xl font-bold text-[#002147] mb-4">Support Email</h3>
                                    <p className="text-lg text-slate-500 mb-2">Direct access to our ministry success team.</p>
                                    <a href="mailto:support@shepherdos.com" className="text-xl font-bold text-[#D4AF37] hover:border-b-2 border-[#D4AF37] transition-all pb-1">support@shepherdos.com</a>
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold text-[#002147] mb-4">Response Time</h3>
                                    <p className="text-lg text-slate-500 leading-relaxed font-light">
                                        We value your time. Our team typically responds to all inquiries within <span className="font-bold text-[#002147]">4 business hours</span>.
                                    </p>
                                </div>

                                <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                                    <h3 className="text-xl font-bold text-[#002147] mb-4">Existing Customers</h3>
                                    <p className="text-slate-600 mb-6">Need help with your current account? Visit our dedicated support portal for documentation and live chat.</p>
                                    <Link href="/login" className="font-bold text-[#002147] flex items-center group">
                                        Go to Support Portal
                                        <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
