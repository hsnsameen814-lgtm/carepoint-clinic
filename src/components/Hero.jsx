


function Hero() {
  return (
    <section
      id="home"
      className="bg-teal-50 min-h-150 flex items-center px-6 py-16"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left content */}
        <div>
          <p className="text-teal-700 font-semibold uppercase tracking-widest text-sm mb-4">
            Welcome to CarePoint Clinic
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-teal-950 leading-tight mb-6">
            Your Health,
            <span className="text-teal-700"> Our Priority.</span>
          </h1>

          <p className="text-slate-600 text-lg leading-relaxed mb-8 max-w-xl">
            Compassionate care, trusted medical guidance and a
            comfortable experience for you and your family.
            Your journey towards better health starts here.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#appointment"
              className="bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal-800 transition-colors"
            >
              Book Appointment
            </a>

            <a
              href="#services"
              className="border border-teal-700 text-teal-800 px-6 py-3 rounded-lg font-semibold hover:bg-teal-100 transition-colors"
            >
              Explore Services
            </a>
          </div>
        </div>

        {/* Right visual panel */}
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
          <div className="bg-teal-100 rounded-2xl p-8 text-center">
            <div className="text-6xl mb-5 text-teal-700">✚</div>

            <h2 className="text-2xl font-bold text-teal-950 mb-3">
              Care That Comes First
            </h2>

            <p className="text-slate-600 leading-relaxed">
              A welcoming place for your everyday healthcare needs.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-slate-50 rounded-xl p-4 text-center">
              <h3 className="font-bold text-teal-800">
                Patient First
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Personal attention
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 text-center">
              <h3 className="font-bold text-teal-800">
                Easy Booking
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Simple enquiries
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
