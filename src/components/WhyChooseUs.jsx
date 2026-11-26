
function WhyChooseUs() {

  const features = [
    {
      icon: "👨‍⚕️",
      title: "Experienced Doctors",
      description:
        "Our skilled doctors provide professional and reliable medical care."
    },
    {
      icon: "💚",
      title: "Patient-Centred Care",
      description:
        "We focus on individual needs and make every patient feel valued."
    },
    {
      icon: "🏥",
      title: "Modern Facilities",
      description:
        "Our clinic provides a comfortable environment with modern facilities."
    },
    {
      icon: "📅",
      title: "Easy Appointments",
      description:
        "Schedule your appointments easily and receive timely medical attention."
    }
  ];

  return (
    <section className="bg-white py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">

          <p className="text-teal-700 font-semibold uppercase tracking-wider">
            Why Choose Us
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Your Health Is Our Priority
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We are committed to providing quality healthcare
            with compassion, trust and dedication.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition duration-300"
            >

              <div className="text-4xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;
