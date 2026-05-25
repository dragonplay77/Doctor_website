import { motion } from 'motion/react';

export default function PrivacyPolicy() {
  const lastUpdated = 'May 2026';

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-slate-500">
            Last Updated: {lastUpdated}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="prose prose-slate max-w-none space-y-8"
        >
          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              1. Introduction
            </h2>
            <p className="text-slate-600 leading-relaxed">
              At Sadet Adult Day Care, we are committed to protecting your privacy and ensuring you have a positive experience on our website. This Privacy Policy explains how we handle information in connection with our services.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              2. Information We Collect
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                <strong>Direct Data Collection:</strong> We do not directly collect personal information from our website visitors. Our website is informational and does not include forms that capture personal data, account creation, or user tracking.
              </p>
              <p>
                <strong>Communication:</strong> If you contact us via phone or email, the information you provide (name, phone number, email, message) is used solely to respond to your inquiry and will not be shared or used for any other purpose.
              </p>
            </div>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              3. Hosting and Technical Data
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Our website is hosted by a third-party provider. Like all websites, our hosting provider may automatically collect and process technical data such as:
            </p>
            <ul className="mt-4 space-y-2 text-slate-600 ml-6">
              <li className="flex items-start">
                <span className="text-sky-600 mr-3">•</span>
                <span>IP addresses for security and performance monitoring</span>
              </li>
              <li className="flex items-start">
                <span className="text-sky-600 mr-3">•</span>
                <span>General location information for analytics purposes</span>
              </li>
              <li className="flex items-start">
                <span className="text-sky-600 mr-3">•</span>
                <span>Browser and device information for optimization</span>
              </li>
            </ul>
            <p className="text-slate-600 leading-relaxed mt-4">
              This data is processed according to our hosting provider's privacy policies and is used only to maintain website security, performance, and service reliability.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              4. Cookies and Tracking
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Our website does not use tracking cookies or analytics that collect personal information. Technical cookies may be used by our hosting provider for security and performance purposes only.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              5. Third-Party Services
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Our website includes links to our social media pages (Instagram and Facebook). When you visit these external sites, their privacy policies apply. We are not responsible for the privacy practices of third-party services.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              6. Your Rights
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Since we do not collect personal data directly through our website, there is minimal personal information for us to manage. If you have any questions about your privacy or wish to update contact information you've shared with us, please contact us directly at:
            </p>
            <div className="mt-4 p-4 bg-sky-50 rounded-lg border border-sky-100">
              <p className="text-slate-700 font-medium">
                📞 (502) 224-9546
              </p>
              <p className="text-slate-700 font-medium">
                📧 sadetdaycare@gmail.com
              </p>
            </div>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              7. Changes to This Policy
            </h2>
            <p className="text-slate-600 leading-relaxed">
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last Updated" date. Continued use of our website following any changes constitutes your acceptance of the updated policy.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              8. Contact Us
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              If you have any questions or concerns about our Privacy Policy, please don't hesitate to contact us:
            </p>
            <div className="p-4 bg-sky-50 rounded-lg border border-sky-100 space-y-2">
              <p className="text-slate-700">
                <strong>Sadet Adult Day Care</strong>
              </p>
              <p className="text-slate-700">
                4910 Bardstown Rd
                <br />
                Louisville, KY 40291
              </p>
              <p className="text-slate-700">
                <strong>Phone:</strong> (502) 224-9546
              </p>
              <p className="text-slate-700">
                <strong>Email:</strong> sadetdaycare@gmail.com
              </p>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
