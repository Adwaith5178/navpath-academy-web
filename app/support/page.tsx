export default function SupportPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-[#0B192C] mb-6">Support Center</h1>
      <p className="text-gray-700 mb-8">
        Need help with your NavPath Academy account or courses? Our support team is here to assist you.
      </p>

      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-8">
        <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
        <ul className="space-y-3 text-gray-700">
          <li><strong>Email:</strong> <a href="mailto:support@navpathacademy.com" className="text-blue-600 hover:underline">support@navpathacademy.com</a></li>
          <li><strong>Phone:</strong> +91 98765 43210</li>
          <li><strong>Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM (IST)</li>
        </ul>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Frequently Asked Questions</h2>
        <div>
          <h3 className="font-medium text-gray-900">How do I access my mock tests?</h3>
          <p className="text-gray-600 text-sm mt-1">Navigate to the "Mock Tests" section in your left sidebar menu to view pending and completed tests.</p>
        </div>
        <div>
          <h3 className="font-medium text-gray-900">I forgot my password, what should I do?</h3>
          <p className="text-gray-600 text-sm mt-1">Please contact support or use the "Forgot Password" link on the login page to reset your credentials.</p>
        </div>
      </div>
    </main>
  );
}