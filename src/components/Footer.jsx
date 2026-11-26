
function Footer() {

  return (
    <footer className="bg-teal-950 text-white pt-16 pb-6 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

          {/* Clinic Information */}

          <div>
            <h2 className="text-2xl font-bold mb-5">
              CarePoint Clinic
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Your health is our priority.
              We are committed to providing compassionate,
              reliable and quality healthcare for your family.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-lg font-bold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>
                <a href="#home" className="hover:text-teal-300 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-teal-300 transition">
                  About Us
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-teal-300 transition">
                  Services
                </a>
              </li>

              <li>
                <a href="#doctors" className="hover:text-teal-300 transition">
                  Our Doctors
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-teal-300 transition">
                  Contact Us
                </a>
              </li>

            </ul>
          </div>

          {/* Our Services */}

          <div>
            <h3 className="text-lg font-bold mb-5">
              Our Services
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>General Consultation</li>
              <li>Preventive Health Checkups</li>
              <li>Family Healthcare</li>
              <li>Health Guidance</li>

            </ul>
          </div>

          {/* Contact Information */}

          <div>
            <h3 className="text-lg font-bold mb-5">
              Contact Us
            </h3>

            <ul className="space-y-4 text-gray-300">

              <li>📍 Your Clinic Address</li>
              <li>📞 Your Phone Number</li>
              <li>✉️ Your Clinic Email</li>

            </ul>

            <div className="flex gap-4 mt-6">

              <a href="#" aria-label="Facebook"
                className="hover:text-teal-300 transition">
                Facebook
              </a>

              <a href="#" aria-label="Instagram"
                className="hover:text-teal-300 transition">
                Instagram
              </a>

            </div>

          </div>

        </div>

        {/* Copyright */}

        <div className="border-t border-teal-800 pt-6 text-center">

          <p className="text-gray-300 text-sm">
            © {new Date().getFullYear()} CarePoint Clinic.
            All Rights Reserved.
          </p>

          <p className="text-gray-400 text-sm mt-2">
            Designed with care for better healthcare.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
