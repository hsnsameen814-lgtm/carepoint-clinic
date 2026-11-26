
function Testimonials() {

  const testimonials = [
    {
      name: "Ananya Rao",
      role: "Patient",
      rating: "★★★★★",
      review:
        "The doctors are very friendly and professional. I had a wonderful experience during my visit."
    },
    {
      name: "Vikram Kumar",
      role: "Patient",
      rating: "★★★★★",
      review:
        "The clinic is clean, well-maintained and the staff are very helpful. Highly recommended."
    },
    {
      name: "Meera Sharma",
      role: "Patient",
      rating: "★★★★★",
      review:
        "I received excellent care and attention. The appointment process was also very convenient."
    }
  ];

  return (
    <section className="bg-gray-50 py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">

          <p className="text-teal-700 font-semibold uppercase tracking-wider">
            Testimonials
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            What Our Patients Say
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We value the trust our patients place in us.
            Here is what they have to say about their experience.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {testimonials.map((testimonial, index) => (

            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition duration-300"
            >

              <div className="text-yellow-500 text-xl mb-5">
                {testimonial.rating}
              </div>

              <p className="text-gray-600 leading-relaxed mb-6">
                "{testimonial.review}"
              </p>

              <div className="border-t border-gray-200 pt-5">

                <h3 className="text-lg font-bold text-gray-900">
                  {testimonial.name}
                </h3>

                <p className="text-teal-700 text-sm mt-1">
                  {testimonial.role}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;
