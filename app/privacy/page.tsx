export default function PrivacyPage() {
  return (
    <div className="min-h-screen w-full bg-gray-50 py-12">
      <main className="max-w-3xl mx-auto px-8 py-10 bg-white rounded-xl shadow-sm border border-gray-100">
        <h1 className="text-3xl font-bold text-[#0B192C] mb-6">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

        <div className="space-y-6 text-gray-700">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Information We Collect</h2>
            <p>We collect information you provide directly to us when creating an account, including your name, email address, phone number, and educational background. We also track your course progress and test scores to provide a personalized learning experience.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">2. How We Use Your Information</h2>
            <p>We use the information we collect to operate and maintain the NavPath Academy platform, to send you technical notices and support messages, and to communicate with you about products, services, and events.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">3. Data Security</h2>
            <p>We implement appropriate technical and organizational security measures to protect your personal information against accidental or unlawful destruction, loss, alteration, or unauthorized disclosure or access.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">4. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at support@navpathacademy.com.</p>
          </section>
        </div>
      </main>
    </div>
  );
}