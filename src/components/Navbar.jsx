
        
import { useState } from "react";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="w-full bg-white shadow-sm">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Clinic Logo */}

        <a href="#home" onClick={closeMenu}>
          <h2 className="text-2xl font-bold text-teal-800 tracking-tight">
            CarePoint
          </h2>

          <p className="text-xs text-teal-600 tracking-widest">
            CLINIC
          </p>
        </a>

        {/* Desktop Navigation */}

        <div className="hidden md:flex items-center gap-8">

          <a href="#home" className="text-slate-700 hover:text-teal-700 transition-colors">
            Home
          </a>

          <a href="#about" className="text-slate-700 hover:text-teal-700 transition-colors">
            About
          </a>

          <a href="#services" className="text-slate-700 hover:text-teal-700 transition-colors">
            Services
          </a>

          <a href="#doctors" className="text-slate-700 hover:text-teal-700 transition-colors">
            Doctors
          </a>

        </div>

        {/* Desktop Appointment Button */}

        <a
          href="#appointment"
          className="hidden md:block bg-teal-700 text-white px-5 py-3 rounded-lg font-semibold hover:bg-teal-800 transition-colors"
        >
          Book Appointment
        </a>

        {/* Mobile Menu Button */}

        

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-teal-800 text-2xl"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile Navigation */}

      {menuOpen && (
        <div
        id="mobile-navigation"
        className="md:hidden bg-white border-t border-gray-100 px-6 py-5 space-y-5">

          <a href="#home" onClick={closeMenu} className="block text-slate-700 hover:text-teal-700">
            Home
          </a>

          <a href="#about" onClick={closeMenu} className="block text-slate-700 hover:text-teal-700">
            About
          </a>

          <a href="#services" onClick={closeMenu} className="block text-slate-700 hover:text-teal-700">
            Services
          </a>

          <a href="#doctors" onClick={closeMenu} className="block text-slate-700 hover:text-teal-700">
            Doctors
          </a>

          <a
            href="#appointment"
            onClick={closeMenu}
            className="block text-center bg-teal-700 text-white px-5 py-3 rounded-lg font-semibold hover:bg-teal-800"
          >
            Book Appointment
          </a>

        </div>
      )}

    </nav>
  );
}

export default Navbar;
