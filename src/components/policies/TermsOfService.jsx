import PolicyLayout from './PolicyLayout';
import { Link } from 'react-router-dom';

export default function TermsOfService() {
    return (
        <PolicyLayout
            label="LEGAL"
            title="Terms of Service"
            subheading="The ground rules for using our site and buying our products. Plain and simple."
            lastUpdated="March 2025"
        >
            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Overview</h2>
                <p className="text-[#E8E6F0]/80 mb-4">
                    These Terms of Service ("Terms") govern your use of elevair.in (the "Site") and any purchase of products from Elevair ("we," "us," "our"). By accessing our Site or placing an order, you agree to be bound by these Terms. Please read them carefully.
                </p>
                <p className="text-[#E8E6F0]/80">
                    If you do not agree with any part of these Terms, you may not use our Site.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Use of the Site</h2>
                <ul className="list-disc pl-5 space-y-3 text-[#E8E6F0]/80">
                    <li>You must be at least 18 years old, or have the permission of a parent or legal guardian, to use this Site.</li>
                    <li>You agree not to use the Site for any unlawful purpose or in any way that could harm, disable, or impair the Site or interfere with other users' access.</li>
                    <li>We reserve the right to refuse service to anyone at any time, for any reason.</li>
                </ul>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Products</h2>
                <ul className="list-disc pl-5 space-y-3 text-[#E8E6F0]/80">
                    <li>All product descriptions, images, and specifications are as accurate as we can make them, but minor variations may exist.</li>
                    <li>We reserve the right to modify or discontinue any product at any time without notice.</li>
                    <li>Prices are listed in Indian Rupees (INR) and are subject to change. Any changes in price will not affect orders already confirmed.</li>
                </ul>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Orders & Payment</h2>
                <ul className="list-disc pl-5 space-y-3 text-[#E8E6F0]/80">
                    <li>Placing an order constitutes an offer to purchase. We reserve the right to refuse or cancel any order.</li>
                    <li>Payment is required at the time of order (except for Cash on Delivery orders).</li>
                    <li>We use secure, third-party payment processors. We do not store your full card details on our servers.</li>
                    <li>Cash on Delivery (COD) is available pan-India.</li>
                </ul>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Shipping</h2>
                <p className="text-[#E8E6F0]/80">
                    Shipping is governed by our <Link to="/policies/shipping-policy" className="text-[#7B61FF] hover:underline">Shipping Policy</Link>. By placing an order, you also agree to those terms.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Intellectual Property</h2>
                <p className="text-[#E8E6F0]/80">
                    All content on this Site — including text, images, logos, product designs, and branding — is the property of Elevair and protected under applicable intellectual property laws. You may not reproduce, distribute, or use any content without our express written permission.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">User Content</h2>
                <p className="text-[#E8E6F0]/80">
                    If you submit reviews, feedback, or any other content to our Site, you grant us a non-exclusive, royalty-free license to use, display, and distribute that content in connection with our business.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Disclaimer of Warranties</h2>
                <p className="text-[#E8E6F0]/80">
                    Our products and Site are provided on an "as is" basis. We make no warranties, express or implied, regarding the fitness of our products for any particular purpose beyond their stated use. Elevair nasal strips are wellness products, not medical devices for the treatment of any condition.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Limitation of Liability</h2>
                <p className="text-[#E8E6F0]/80">
                    To the maximum extent permitted by law, Elevair shall not be liable for any indirect, incidental, or consequential damages arising from your use of our products or Site.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Governing Law</h2>
                <p className="text-[#E8E6F0]/80">
                    These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in India.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Changes to These Terms</h2>
                <p className="text-[#E8E6F0]/80">
                    We may update these Terms at any time. Continued use of the Site after changes are posted constitutes your acceptance of the revised Terms.
                </p>
            </section>

            <hr className="border-white/5 my-12" />

            <section className="mb-12">
                <h2 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-4 border-l-4 border-[#7B61FF] pl-4">Contact</h2>
                <p className="text-[#E8E6F0]/80">
                    Questions about these Terms? Email us at <a href="mailto:elevair1@gmail.com" className="text-[#7B61FF] hover:underline">elevair1@gmail.com</a>.
                </p>
            </section>
        </PolicyLayout>
    );
}
