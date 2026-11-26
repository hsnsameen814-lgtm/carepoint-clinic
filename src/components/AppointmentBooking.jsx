
import { useState } from "react";

function AppointmentBooking() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    doctor: "",
    date: "",
    time: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);
  }

  return (
    <section id="appointment" className="bg-white py-20 px-6">

      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-10">

          <p className="text-teal-700 font-semibold uppercase tracking-wider">
            Book An Appointment
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Schedule Your Visit
          </h2>

          <p className="text-gray-600 mt-4">
            Fill in your details and request an appointment with our doctors.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 p-8 rounded-xl shadow-sm space-y-5"
        >

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Patient Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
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
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Select Doctor
            </label>

            <select
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-teal-600"
            >
              <option value="">Choose a doctor</option>
              <option value="Dr. Rahul Sharma">Dr. Rahul Sharma</option>
              <option value="Dr. Priya Reddy">Dr. Priya Reddy</option>
              <option value="Dr. Arjun Mehta">Dr. Arjun Mehta</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Appointment Date
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3 cursor-pointer"
                min={new Date().toISOString().split("T")[0]}
                cursor="pointer"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Preferred Time
              </label>

              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3"
              >
                <option value="">Select time</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="03:00 PM">03:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
              </select>
            </div>

          </div>

          <button
            type="submit"
            className="w-full bg-teal-700 text-white py-3 rounded-lg font-semibold hover:bg-teal-800 transition cursor-pointer"
          >
            Book Appointment
          </button>

          {submitted && (
            <div className="bg-green-100 text-green-800 p-4 rounded-lg">

              <h3 className="font-bold">
                Appointment Request Submitted!
              </h3>

              <p className="mt-2">
                Thank you, {formData.name}.
                Your appointment request with {formData.doctor}  is ready for confirmation.
              </p>

              <p className="mt-1">
                Date: {formData.date}
              </p>

              <p>
                Time: {formData.time}
              </p>

            </div>
          )}

        </form>

      </div>

    </section>
  );
}

export default AppointmentBooking;
