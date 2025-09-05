// eslint-disable-next-line no-unused-vars
import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="max-w-3xl px-4 py-10 mx-auto text-gray-700">
      <h1 className="mb-6 text-3xl font-bold">Privacy Policy</h1>

      <p className="mb-4">
        At <strong>Forever</strong>, we respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information when you visit our website or make a purchase.
      </p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">1. Information We Collect</h2>
      <p className="mb-4">
        We may collect the following information:
      </p>
      <ul className="mb-4 list-disc list-inside">
        <li>Personal identification details (name, email, phone number, shipping address)</li>
        <li>Payment information (processed securely via third-party services)</li>
        <li>Browsing data (IP address, browser type, pages visited, etc.)</li>
      </ul>

      <h2 className="mt-6 mb-2 text-xl font-semibold">2. How We Use Your Information</h2>
      <p className="mb-4">
        We use the information to:
      </p>
      <ul className="mb-4 list-disc list-inside">
        <li>Process and ship your orders</li>
        <li>Improve our website and customer service</li>
        <li>Send updates and promotional offers (with your consent)</li>
        <li>Prevent fraud and ensure security</li>
      </ul>

      <h2 className="mt-6 mb-2 text-xl font-semibold">3. Data Sharing</h2>
      <p className="mb-4">
        We do not sell or rent your personal information. We may share data with trusted third-party service providers for purposes like payment processing, order fulfillment, and analytics — under strict confidentiality agreements.
      </p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">4. Cookies</h2>
      <p className="mb-4">
        We use cookies to personalize your experience and analyze website traffic. You can control or disable cookies through your browser settings.
      </p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">5. Data Security</h2>
      <p className="mb-4">
        We implement security measures to protect your data. However, no method of transmission over the internet is 100% secure.
      </p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">6. Your Rights</h2>
      <p className="mb-4">
        You have the right to access, update, or delete your personal information. Contact us at <a href="mailto:support@forever.com" className="text-blue-600">support@forever.com</a> to make a request.
      </p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">7. Changes to This Policy</h2>
      <p className="mb-4">
        We may update this policy from time to time. Changes will be posted on this page with an updated effective date.
      </p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">8. Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us at <a href="mailto:support@forever.com" className="text-blue-600">support@forever.com</a>.
      </p>
    </div>
  );
};

export default PrivacyPolicy;
