import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-[#0A0A14] w-full rounded-t-[4rem] px-6 md:px-20 pt-24 pb-8 border-t border-white/5 relative z-10 -mt-[4rem]">
            <div className="max-w-[1200px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-20">
                    <div className="flex flex-col gap-4">
                        <h3 className="font-sora font-bold text-xl uppercase tracking-[0.15em] text-[#E8E6F0]">ELEVAIR</h3>
                        <p className="font-instrument italic text-[#7B61FF] text-3xl">Breathe beyond limits.</p>
                        <svg width="36" height="24" viewBox="0 0 24 16" fill="none" className="mt-2 opacity-50">
                            <path d="M0 8 Q3 2, 6 8 Q9 14, 12 8 Q15 2, 18 8 Q21 14, 24 8"
                                stroke="#7B61FF" strokeWidth="1.5" fill="none" strokeLinecap="round">
                                <animate attributeName="stroke-dashoffset" from="48" to="0" dur="3s" repeatCount="indefinite" />
                                <animate attributeName="stroke-dasharray" from="0 48" to="48 0" dur="3s" repeatCount="indefinite" />
                            </path>
                        </svg>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="font-sora font-semibold text-[#E8E6F0] mb-2">Explore</h4>
                        <Link to="/catalog" className="font-sora text-[#E8E6F0]/60 hover:text-[#7B61FF] transition-colors text-sm">Products</Link>
                        <Link to="/science" className="font-sora text-[#E8E6F0]/60 hover:text-[#7B61FF] transition-colors text-sm">Science</Link>
                        <Link to="/reviews" className="font-sora text-[#E8E6F0]/60 hover:text-[#7B61FF] transition-colors text-sm">Reviews</Link>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="font-sora font-semibold text-[#E8E6F0] mb-2">Support</h4>
                        <Link to="/policies/contact-information" className="font-sora text-[#E8E6F0]/60 hover:text-[#7B61FF] transition-colors text-sm">Contact</Link>
                        <Link to="/policies/shipping-policy" className="font-sora text-[#E8E6F0]/60 hover:text-[#7B61FF] transition-colors text-sm">Order Tracking</Link>
                        <Link to="/faq" className="font-sora text-[#E8E6F0]/60 hover:text-[#7B61FF] transition-colors text-sm">FAQs</Link>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h4 className="font-sora font-semibold text-[#E8E6F0] mb-2">Legal</h4>
                        <Link to="/policies/contact-information" className="font-sora text-[#E8E6F0]/60 hover:text-[#7B61FF] transition-colors text-sm">Privacy Policy</Link>
                        <Link to="/policies/refund-policy" className="font-sora text-[#E8E6F0]/60 hover:text-[#7B61FF] transition-colors text-sm">Refund Policy</Link>
                        <Link to="/policies/terms-of-service" className="font-sora text-[#E8E6F0]/60 hover:text-[#7B61FF] transition-colors text-sm">Terms of Service</Link>
                        <Link to="/policies/shipping-policy" className="font-sora text-[#E8E6F0]/60 hover:text-[#7B61FF] transition-colors text-sm">Shipping Policy</Link>
                    </div>
                </div>

                <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-8">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#7B61FF] opacity-80" style={{ animation: 'breath-pulse var(--breath-duration) ease-in-out infinite' }}></div>
                    <span className="font-fira text-xs font-bold text-[#E8E6F0]/50 tracking-[0.1em] uppercase">AIRFLOW SYSTEMS OPERATIONAL</span>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="font-fira text-[#E8E6F0]/40 text-xs">© 2026 ELEVAIR</p>
                    <p className="font-fira text-[#E8E6F0]/40 text-xs">Built for those who push further.</p>
                </div>
            </div>
        </footer>
    );
}
