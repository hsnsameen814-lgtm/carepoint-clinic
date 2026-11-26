
function Services() {
  const services = [
    {
      icon: "🩺",
      title: "General Consultation",
      description:
        "Get professional medical advice and treatment for common health concerns."
    },
    {
      icon: "❤️",
      title: "Preventive Health Checkups",
      description:
        "Stay healthy with regular health assessments and preventive care."
    },
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Family Healthcare",
      description:
        "Personalized healthcare support for every member of your family."
    },
    {
      icon: "🌿",
      title: "Health Guidance",
      description:
        "Receive guidance on healthy habits, nutrition and everyday wellness."
    }
  ];

  return (
    <section id="services" className="bg-gray-50 py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">

          <p className="text-teal-700 font-semibold uppercase tracking-wider">
            Our Services
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Healthcare Services for Your Family
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We provide compassionate and reliable healthcare
            services to help you and your family stay healthy.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition duration-300"
            >

              <div className="text-4xl mb-5">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;
