export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 prose prose-blue">
      <h1 className="text-3xl font-bold text-[#0B192C] mb-6">Terms & Conditions</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
      
      <div className="space-y-6 text-gray-700">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Acceptance of Terms</h2>
          <p>By accessing and using NavPath Academy, you accept and agree to be bound by the terms and provision of this agreement. Furthermore, when using these specific services, you shall be subject to any posted guidelines or rules applicable to such services.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">2. Use of Educational Material</h2>
          <p>All content provided on this platform, including courses, mock tests, and videos, is the exclusive property of NavPath Academy. The content is protected by copyright laws. You may not reproduce, distribute, or screen-record any material without prior written permission.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">3. User Accounts</h2>
          <p>To use most features of our application, you must register for an account. You agree to provide accurate information and keep it updated. You are responsible for maintaining the confidentiality of your account and password.</p>
        </section>
      </div>
    </main>
  );
}