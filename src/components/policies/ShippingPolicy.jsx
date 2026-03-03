import PolicyLayout from './PolicyLayout';
import { Link } from 'react-router-dom';

export default function ShippingPolicy() {
    return (
        <PolicyLayout
            label="ORDERS & DELIVERY"
            title="Shipping Policy"
            subheading="Fresh air is on its way. Here's what to expect after you place your order."
            lastUpdated="March 2025"
        >
            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Where We Ship</h2>
                <p className="text-[#E8E6F0]/80">
                    We currently ship within India only. We're working on expanding internationally — stay tuned.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Processing Time</h2>
                <p className="text-[#E8E6F0]/80 mb-4">
                    All orders are processed within 1–2 business days (Monday to Saturday, excluding public holidays). Orders placed on Sundays or public holidays are processed the next business day.
                </p>
                <p className="text-[#E8E6F0]/80">
                    You will receive an order confirmation email immediately after purchase, and a shipping confirmation with tracking details once your order has been dispatched.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Estimated Delivery Times</h2>

                <div className="overflow-x-auto my-8">
                    <table className="w-full text-left border-collapse min-w-[500px]">
                        <thead>
                            <tr className="border-b border-white/10 text-xs md:text-sm font-sora font-semibold text-[#7B61FF] tracking-wider uppercase">
                                <th className="py-4 font-normal">Location</th>
                                <th className="py-4 font-normal">Estimated Delivery</th>
                            </tr>
                        </thead>
                        <tbody className="text-[#E8E6F0]/80">
                            <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                                <td className="py-4 pr-4">Metro cities (Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Pune, Kolkata)</td>
                                <td className="py-4">1–2 business days</td>
                            </tr>
                            <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                                <td className="py-4 pr-4">Tier-2 & Tier-3 cities</td>
                                <td className="py-4">2–4 business days</td>
                            </tr>
                            <tr className="hover:bg-white/[0.02] transition-colors">
                                <td className="py-4 pr-4">Remote / rural areas</td>
                                <td className="py-4">4–7 business days</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <p className="text-[#E8E6F0]/80">
                    These are estimates and not guarantees. Actual delivery times may vary based on courier availability, weather, or other external factors.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Shipping Charges</h2>
                <ul className="list-disc pl-5 space-y-3 text-[#E8E6F0]/80">
                    <li><strong>Standard Shipping:</strong> Free on all orders above ₹499</li>
                    <li><strong>Orders below ₹499:</strong> A flat shipping fee of ₹49 applies</li>
                    <li><strong>Expedited/Express Shipping:</strong> Available at checkout for select pin codes (rates shown at checkout)</li>
                </ul>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Cash on Delivery (COD)</h2>
                <p className="text-[#E8E6F0]/80">
                    COD is available pan-India. A small COD convenience fee may apply and will be shown at checkout. Please ensure someone is available at the delivery address to receive and pay for the order.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Order Tracking</h2>
                <p className="text-[#E8E6F0]/80">
                    Once your order ships, you'll receive a tracking number via email and/or SMS. Use this to track your shipment on the courier partner's website.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Undelivered or Returned Packages</h2>
                <p className="text-[#E8E6F0]/80 mb-4">
                    If a package is returned to us due to an incorrect address, failed delivery attempts, or refusal at the door:
                </p>
                <ul className="list-disc pl-5 space-y-3 text-[#E8E6F0]/80 mb-4">
                    <li>We will contact you to arrange re-delivery (additional shipping charges may apply).</li>
                    <li>If re-delivery is not possible, a refund will be issued minus original shipping costs.</li>
                </ul>
                <p className="text-[#E8E6F0]/80">
                    Please double-check your shipping address before placing your order.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Damaged in Transit</h2>
                <p className="text-[#E8E6F0]/80">
                    If your order arrives damaged, please refer to our <Link to="/policies/refund-policy" className="text-[#7B61FF] hover:underline">Refund Policy</Link> for next steps.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Questions?</h2>
                <p className="text-[#E8E6F0]/80">
                    Email us at <a href="mailto:elevair1@gmail.com" className="text-[#7B61FF] hover:underline">elevair1@gmail.com</a> or visit our <Link to="/policies/contact-information" className="text-[#7B61FF] hover:underline">Contact page</Link>.
                </p>
            </section>
        </PolicyLayout>
    );
}
