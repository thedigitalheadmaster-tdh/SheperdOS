import Link from "next/link";

export default function MarketingFooter() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
                    {/* Brand Col */}
                    <div className="col-span-2 lg:col-span-2">
                        <Link href="/" className="flex items-center space-x-2 mb-6">
                            <div className="w-8 h-8 bg-[#002147] rounded flex items-center justify-center">
                                <span className="text-[#D4AF37] font-bold text-lg">S</span>
                            </div>
                            <span className="text-xl font-bold text-[#002147] tracking-tight">
                                Shepherd<span className="text-[#D4AF37]">OS</span>
                            </span>
                        </Link>
                        <p className="text-slate-500 max-w-xs mb-6">
                            A stable, secure, and approachable platform for modern ministry management. Built with integrity for churches of all sizes.
                        </p>
                    </div>

                    {/* Product Col */}
                    <div>
                        <h4 className="font-bold text-[#002147] mb-4">Product</h4>
                        <ul className="space-y-3">
                            <li><Link href="/features" className="text-slate-500 hover:text-[#002147] transition-colors">Features</Link></li>
                            <li><Link href="/pricing" className="text-slate-500 hover:text-[#002147] transition-colors">Pricing</Link></li>
                            <li><Link href="/security" className="text-slate-500 hover:text-[#002147] transition-colors">Security</Link></li>
                        </ul>
                    </div>

                    {/* Company Col */}
                    <div>
                        <h4 className="font-bold text-[#002147] mb-4">Company</h4>
                        <ul className="space-y-3">
                            <li><Link href="/about" className="text-slate-500 hover:text-[#002147] transition-colors">About</Link></li>
                            <li><Link href="/contact" className="text-slate-500 hover:text-[#002147] transition-colors">Contact</Link></li>
                            <li><Link href="/faq" className="text-slate-500 hover:text-[#002147] transition-colors">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Legal Col */}
                    <div>
                        <h4 className="font-bold text-[#002147] mb-4">Legal</h4>
                        <ul className="space-y-3">
                            <li><Link href="/privacy" className="text-slate-500 hover:text-[#002147] transition-colors">Privacy</Link></li>
                            <li><Link href="/terms" className="text-slate-500 hover:text-[#002147] transition-colors">Terms</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <p className="text-slate-400 text-sm">
                        © {currentYear} ShepherdOS. All rights reserved. Built for the glory of the Kingdom.
                    </p>
                    <div className="flex space-x-6">
                        <span className="text-slate-400 text-sm">National-Grade Security</span>
                        <span className="text-slate-400 text-sm">99.9% Uptime</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
