

function About() {
  return (
    <section id="about" className="bg-white py-20 px-6">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        
        <div>
          <p className="text-teal-700 font-semibold uppercase tracking-widest text-sm mb-3">
            About Our Clinic
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-teal-950 leading-tight mb-6">
            Healthcare With
            <span className="text-teal-700"> Compassion and Care</span>
          </h2>

          <p className="text-slate-600 leading-relaxed mb-5">
            Welcome to CarePoint Clinic, where we believe that
            every patient deserves attention, respect and
            compassionate healthcare.
          </p>

          <p className="text-slate-600 leading-relaxed mb-8">
            Our goal is to create a comfortable and welcoming
            environment where individuals and families can
            access healthcare guidance and support.
          </p>

          <a
            href="#appointment"
            className="inline-block bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal-800 transition-colors"
          >
            Get in Touch
          </a>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div className="bg-teal-50 p-6 rounded-2xl">
            <div className="text-3xl mb-4 text-teal-700">♡</div>
            <h3 className="text-xl font-bold text-teal-900 mb-3">
              Patient First
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We value every patient's concerns and individual needs.
            </p>
          </div>

          <div className="bg-teal-50 p-6 rounded-2xl">
            <div className="text-3xl mb-4 text-teal-700">✚</div>
            <h3 className="text-xl font-bold text-teal-900 mb-3">
              Compassionate Care
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We aim to make every interaction welcoming and respectful.
            </p>
          </div>

          <div className="bg-teal-50 p-6 rounded-2xl sm:col-span-2">
            <div className="text-3xl mb-4 text-teal-700">✓</div>
            <h3 className="text-xl font-bold text-teal-900 mb-3">
              Your Well-being Matters
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We believe good healthcare begins with listening,
              understanding and clear communication.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About
