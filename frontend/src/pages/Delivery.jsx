// eslint-disable-next-line no-unused-vars
import React from 'react';

const Delivery = () => {
  return (
    <div className="max-w-4xl px-4 py-10 mx-auto text-gray-800">
      <h1 className="mb-6 text-3xl font-bold">Delivery Information</h1>

      <p className="mb-4">
        At <strong>Forever</strong>, we’re committed to ensuring your orders reach you quickly and safely. Here’s everything you need to know about our delivery services:
      </p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">📦 Delivery Options</h2>
      <ul className="mb-4 ml-6 list-disc">
        <li><strong>Standard Delivery</strong>: 3-5 business days.</li>
        <li><strong>Express Delivery</strong>: 1-2 business days.</li>
        <li><strong>Same-Day Delivery</strong>: Available in select locations if you order before 12 PM.</li>
      </ul>

      <h2 className="mt-6 mb-2 text-xl font-semibold">🌍 Shipping Locations</h2>
      <p className="mb-4">
        We currently deliver across Kenya. For international orders, please contact our customer support team before placing your order.
      </p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">💰 Delivery Charges</h2>
      <p className="mb-4">
        Delivery fees vary based on location and delivery method. The total shipping cost will be calculated at checkout.
      </p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">📧 Order Tracking</h2>
      <p className="mb-4">
        Once your order has been dispatched, you will receive an email with tracking details so you can follow your package’s journey.
      </p>

      <h2 className="mt-6 mb-2 text-xl font-semibold">❓ Questions?</h2>
      <p>
        If you have any questions or need help with your delivery, feel free to <a href="/contact" className="text-blue-600 underline">contact us</a>.
      </p>
    </div>
  );
};

export default Delivery;
