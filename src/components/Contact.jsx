
import { useState } from "react";

function Contact() {

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-white py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">

          <p className="text-teal-700 font-semibold uppercase tracking-wider">
            Contact Us
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Get In Touch With Us
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Have questions or need assistance?
            We are always happy to hear from you.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Contact Information */}

          <div className="space-y-8">

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-5">
                Contact Information
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Reach out to us for appointments, enquiries
                or any healthcare assistance.
              </p>
            </div>

            <div className="flex gap-4 items-start">
              <div className="text-2xl">📍</div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Our Address
                </h4>
                <p className="text-gray-600 mt-1">
                  Add your clinic address here.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="text-2xl">📞</div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Phone Number
                </h4>
                <p className="text-gray-600 mt-1">
                  Add your clinic phone number.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="text-2xl">✉️</div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Email Address
                </h4>
                <p className="text-gray-600 mt-1">
                  Add your clinic email address.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="text-2xl">🕒</div>
              <div>
                <h4 className="font-semibold text-gray-900">
                  Working Hours
                </h4>
                <p className="text-gray-600 mt-1">
                  Monday – Saturday: 9 AM – 6 PM
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}

          <div className="bg-gray-50 p-8 rounded-xl shadow-sm">

            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Send Us a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Enter subject"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Your Message
                </label>

                <textarea
                  rows="4"
                  placeholder="Write your message here..."
                  required
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-teal-700 text-white py-3 rounded-lg font-semibold hover:bg-teal-800 transition"
              >
                Send Message
              </button>

              {submitted && (
                <p className="bg-green-100 text-green-800 p-3 rounded-lg">
                  Thank you! Your message has been submitted.
                </p>
              )}

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;
