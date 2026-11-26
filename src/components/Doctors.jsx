
function Doctors() {

  const doctors = [
    {
      name: "Dr. Rahul Sharma",
      specialization: "General Physician",
      experience: "10 Years Experience",
      image: "/images/doctor-rahul.jpg"
     // image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500"
    },
    {
      name: "Dr. Priya Reddy",
      specialization: "Cardiologist",
      experience: "8 Years Experience",
      image: "/images/doctor-priya.jpg",
     // image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500"
    },
    {
      name: "Dr. Arjun Mehta",
      specialization: "Dermatologist",
      experience: "12 Years Experience",
      image: "/images/doctor-arjun.jpg",
     // image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500"
    }
  ];

  return (
    <section id="doctors" className="bg-gray-50 py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">

          <p className="text-teal-700 font-semibold uppercase tracking-wider">
            Our Doctors
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Meet Our Experienced Doctors
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Our dedicated medical professionals are here
            to provide you with quality healthcare.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300"
            >

              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-full h-72 object-cover object-top"
              />

              <div className="p-6 text-center">

                <h3 className="text-xl font-bold text-gray-900">
                  {doctor.name}
                </h3>

                <p className="text-teal-700 font-medium mt-2">
                  {doctor.specialization}
                </p>

                <p className="text-gray-500 text-sm mt-2">
                  {doctor.experience}
                </p>

                <button className="mt-5 bg-teal-700 text-white px-6 py-2 rounded-lg hover:bg-teal-800 transition cursor-pointer">
                  View Profile
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Doctors;
