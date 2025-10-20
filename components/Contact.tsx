
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-orange-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-orange-900 mb-8">Get In Touch</h2>
        <p className="text-lg text-stone-700 max-w-2xl mx-auto mb-8">
          We'd love to hear from you! For catering, bulk orders, or just to say hello, reach out to us.
        </p>
        <div className="text-xl text-stone-800">
          <p className="mb-2">
            <strong>Email:</strong> <a href="mailto:hello@satvikdairy.com" className="text-orange-800 hover:underline">hello@satvikdairy.com</a>
          </p>
          <p>
            <strong>Phone:</strong> <a href="tel:+911234567890" className="text-orange-800 hover:underline">+91 123 456 7890</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
