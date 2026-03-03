import PolicyLayout from './PolicyLayout';
import { Link } from 'react-router-dom';

export default function ContactInformation() {
    return (
        <PolicyLayout
            label="GET IN TOUCH"
            title="Contact Us"
            subheading="Have a question, concern, or just want to say hi? We'd love to hear from you."
        >
            <section className="mb-12 text-center md:text-left">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4 inline-block md:block text-left">We're Here to Help</h2>
                <p className="text-[#E8E6F0]/80 mb-10 md:mb-12">
                    Whether it's a question about your order, our products, or anything else — our team is ready to respond. We aim to get back to every message within 2 business days.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-colors">
                        <div className="text-3xl mb-4 text-[#7B61FF]">📧</div>
                        <h3 className="font-sora font-semibold text-xl mb-2 text-[#E8E6F0]">Email Support</h3>
                        <a href="mailto:elevair1@gmail.com" className="text-[#7B61FF] hover:underline font-medium block mb-4">elevair1@gmail.com</a>
                        <p className="text-[#E8E6F0]/70 text-sm mb-2">For order issues, returns, product questions, or general inquiries.</p>
                        <p className="text-[#E8E6F0]/50 text-xs uppercase tracking-wider font-fira">Response time: Within 2 business days</p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-colors">
                        <div className="text-3xl mb-4 text-[#7B61FF]">🛒</div>
                        <h3 className="font-sora font-semibold text-xl mb-2 text-[#E8E6F0]">Order Tracking</h3>
                        <p className="text-[#E8E6F0]/70 text-sm">
                            Received a shipping confirmation? Track your order using the link in your shipping email, or contact us with your order number and we'll look it up for you.
                        </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-colors md:col-span-2">
                        <div className="text-3xl mb-4 text-[#7B61FF]">🔄</div>
                        <h3 className="font-sora font-semibold text-xl mb-2 text-[#E8E6F0]">Returns & Refunds</h3>
                        <p className="text-[#E8E6F0]/70 text-sm">
                            Please review our <Link to="/policies/refund-policy" className="text-[#7B61FF] hover:underline">Refund Policy</Link> first. If you'd still like to initiate a return, email us with your order number and we'll guide you through it.
                        </p>
                    </div>
                </div>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Business Information</h2>
                <div className="text-[#E8E6F0]/80 space-y-2">
                    <p className="font-medium text-[#E8E6F0]">Elevair</p>
                    <p>India</p>
                    <p>Website: <a href="https://www.elevair.in" className="text-[#7B61FF] hover:underline">www.elevair.in</a></p>
                    <p>Email: <a href="mailto:elevair1@gmail.com" className="text-[#7B61FF] hover:underline">elevair1@gmail.com</a></p>
                </div>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">FAQ Quick Links</h2>
                <ul className="list-disc pl-5 space-y-3 text-[#E8E6F0]/80">
                    <li><Link to="/faq#apply-nasal-strip" className="text-[#7B61FF] hover:underline">How do I apply a nasal strip?</Link></li>
                    <li><Link to="/faq#wear-duration" className="text-[#7B61FF] hover:underline">How long can I wear Elevair strips?</Link></li>
                    <li><Link to="/faq#daily-safety" className="text-[#7B61FF] hover:underline">Are the strips safe for daily use?</Link></li>
                    <li><Link to="/faq#certifications" className="text-[#7B61FF] hover:underline">What certifications does Elevair hold?</Link></li>
                </ul>
            </section>
        </PolicyLayout>
    );
}
