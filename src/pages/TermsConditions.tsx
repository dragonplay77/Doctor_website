import { motion } from 'motion/react';

export default function TermsConditions() {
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
            Terms & Conditions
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
              1. Acceptance of Terms
            </h2>
            <p className="text-slate-600 leading-relaxed">
              By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              2. Website Content
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                <strong>Ownership:</strong> All content on this website, including text, graphics, images, logos, and information, is the exclusive property of Sadet Adult Day Care or its content suppliers and is protected by international copyright laws.
              </p>
              <p>
                <strong>Use Restrictions:</strong> You may view and print pages from this website for personal, non-commercial use only. You may not reproduce, distribute, transmit, modify, or create derivative works of any content without our express written permission.
              </p>
              <p>
                <strong>Unauthorized Use:</strong> Any unauthorized use of the materials contained on this website may violate copyright, trademark, and other applicable laws and could result in legal liability.
              </p>
            </div>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              3. Disclaimer of Warranties
            </h2>
            <p className="text-slate-600 leading-relaxed">
              This website and its contents are provided on an "as-is" basis. Sadet Adult Day Care makes no representations or warranties of any kind, expressed or implied, regarding this website or the information contained therein. We specifically disclaim:
            </p>
            <ul className="mt-4 space-y-2 text-slate-600 ml-6">
              <li className="flex items-start">
                <span className="text-sky-600 mr-3">•</span>
                <span>Warranties of merchantability or fitness for a particular purpose</span>
              </li>
              <li className="flex items-start">
                <span className="text-sky-600 mr-3">•</span>
                <span>Guarantees regarding the accuracy or completeness of information</span>
              </li>
              <li className="flex items-start">
                <span className="text-sky-600 mr-3">•</span>
                <span>Warranties that the website will be uninterrupted or error-free</span>
              </li>
              <li className="flex items-start">
                <span className="text-sky-600 mr-3">•</span>
                <span>Warranties regarding the quality of any products, services, or information</span>
              </li>
            </ul>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              4. Limitation of Liability
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Sadet Adult Day Care shall not be liable for any indirect, incidental, special, or consequential damages arising from or related to your use of this website or its contents, including but not limited to loss of profits, loss of data, or business interruption, even if we have been advised of the possibility of such damages.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              5. Changes to Website and Content
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Sadet Adult Day Care reserves the right to modify, add, or remove any content, services, or features on this website at any time without notice. We also reserve the right to make changes to these Terms & Conditions without prior notice. Continued use of the website following any changes constitutes your acceptance of those changes.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              6. External Links
            </h2>
            <p className="text-slate-600 leading-relaxed">
              This website may contain links to external websites operated by third parties. We are not responsible for the content, accuracy, or practices of these external sites. Your use of external websites is governed by their own terms and conditions. We recommend reviewing the terms and privacy policies of any external websites before using them.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              7. Prohibited Activities
            </h2>
            <p className="text-slate-600 leading-relaxed">
              You agree not to use this website for any unlawful or prohibited activities, including but not limited to:
            </p>
            <ul className="mt-4 space-y-2 text-slate-600 ml-6">
              <li className="flex items-start">
                <span className="text-sky-600 mr-3">•</span>
                <span>Copying, republishing, or redistributing website content without permission</span>
              </li>
              <li className="flex items-start">
                <span className="text-sky-600 mr-3">•</span>
                <span>Attempting to gain unauthorized access to restricted areas</span>
              </li>
              <li className="flex items-start">
                <span className="text-sky-600 mr-3">•</span>
                <span>Introducing viruses or malware</span>
              </li>
              <li className="flex items-start">
                <span className="text-sky-600 mr-3">•</span>
                <span>Harassing or causing harm to other users</span>
              </li>
            </ul>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              8. Intellectual Property Rights
            </h2>
            <p className="text-slate-600 leading-relaxed">
              All logos, service marks, trade names, and trademarks used on this website are owned by Sadet Adult Day Care or licensed to us. You are granted a limited license to view and use these materials for personal use only. Any other use is strictly prohibited.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              9. Governing Law
            </h2>
            <p className="text-slate-600 leading-relaxed">
              These Terms & Conditions are governed by the laws of the State of Kentucky, without regard to its conflict of law provisions. Any legal action or proceeding arising under these terms shall be conducted exclusively in the appropriate state or federal courts located in Kentucky.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              10. Severability
            </h2>
            <p className="text-slate-600 leading-relaxed">
              If any provision of these Terms & Conditions is found to be invalid or unenforceable, that provision shall be severed, and the remaining provisions shall continue in full force and effect.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              11. Contact Us
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              If you have any questions about these Terms & Conditions, please contact us:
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
