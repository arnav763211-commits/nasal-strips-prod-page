import PolicyLayout from './PolicyLayout';

export default function RefundPolicy() {
    return (
        <PolicyLayout
            label="CUSTOMER CARE"
            title="Refund Policy"
            subheading="We stand behind every strip. Here's exactly how returns and refunds work."
            lastUpdated="March 2025"
        >
            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Our Commitment</h2>
                <p className="text-[#E8E6F0]/80">
                    At Elevair, we believe in what we make. Every PeakFlow Nose Strip is manufactured to CE and RoHS standards and quality-checked before it leaves our facility. If something isn't right, we want to make it right.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Eligibility for Returns</h2>
                <ul className="list-disc pl-5 space-y-3 text-[#E8E6F0]/80">
                    <li>Items are eligible for return within 7 days of delivery.</li>
                    <li>Products must be unused, unopened, and in original packaging to qualify for a full refund.</li>
                    <li>Opened or partially used products are not eligible for return due to hygiene reasons, unless the product was received damaged or defective.</li>
                    <li>Sale or discounted items are not eligible for return unless they arrive damaged or defective.</li>
                </ul>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Damaged or Defective Products</h2>
                <p className="text-[#E8E6F0]/80 mb-4">
                    If your order arrives damaged, defective, or incorrect, please contact us within 48 hours of delivery with:
                </p>
                <ul className="list-disc pl-5 space-y-3 text-[#E8E6F0]/80 mb-4">
                    <li>Your order number</li>
                    <li>A clear photo of the damaged/defective item and its packaging</li>
                </ul>
                <p className="text-[#E8E6F0]/80">
                    We will either replace the item or issue a full refund — your choice. No need to return the damaged product.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">How to Initiate a Return</h2>
                <ul className="list-decimal pl-5 space-y-3 text-[#E8E6F0]/80">
                    <li>Email us at <a href="mailto:elevair1@gmail.com" className="text-[#7B61FF] hover:underline">elevair1@gmail.com</a> with your order number and reason for return.</li>
                    <li>Our team will respond within 2 business days with return instructions.</li>
                    <li>Once we receive and inspect the item, your refund will be processed within 5–7 business days to your original payment method.</li>
                </ul>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Refund Timeline</h2>
                <ul className="list-disc pl-5 space-y-3 text-[#E8E6F0]/80">
                    <li><strong>Credit/Debit Card & UPI:</strong> 5–7 business days after approval</li>
                    <li><strong>Cash on Delivery orders:</strong> Refunds are issued via bank transfer. Please provide your bank details when contacting us.</li>
                </ul>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Non-Refundable Items</h2>
                <ul className="list-disc pl-5 space-y-3 text-[#E8E6F0]/80">
                    <li>Opened or used nasal strips (hygiene policy)</li>
                    <li>Items returned after the 7-day window</li>
                    <li>Shipping charges (original delivery fees are non-refundable)</li>
                </ul>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Questions?</h2>
                <p className="text-[#E8E6F0]/80">
                    Reach out to us at <a href="mailto:elevair1@gmail.com" className="text-[#7B61FF] hover:underline">elevair1@gmail.com</a> — we're always happy to help.
                </p>
            </section>
        </PolicyLayout>
    );
}
