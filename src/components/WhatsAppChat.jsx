
function WhatsAppChat() {

  const phoneNumber = "919876543210";
{/*const message = "Hello CarePoint! 👋\n\nI would like to enquire about //booking a doctor's appointment. Could you please provide information about available doctors, appointment timings and consultation fees?\n\nThank you!";*/}
 {/* const message = "Hello CarePoint! \u{1F44B}\n\nI would like to enquire about booking a doctor's appointment. Could you please provide information about available doctors, appointment timings and consultation fees?\n\nThank you!";*/}
{/*const message = `Hello CarePoint! 👋

I would like to enquire about booking a doctor's appointment. Could you please provide information about available doctors, appointment timings and consultation fees?

Thank you!`;*/}
const message = "Hello CarePoint! \uD83D\uDC4B\n\nI would like to enquire about booking a doctor's appointment. Could you please provide information about available doctors, appointment timings and consultation fees?\n\nThank you!";

//console.log(message);

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

 // console.log(encodeURIComponent(message));
 // console.log(whatsappURL);

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition duration-300"
      aria-label="Chat with us on WhatsApp"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-8 h-8"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.33 4.97L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.23h.01c5.46 0 9.91-4.45 9.91-9.91S17.51 2 12.04 2zm0 18.18h-.01a8.25 8.25 0 0 1-4.21-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.27-4.41c0-4.56 3.72-8.27 8.28-8.27a8.22 8.22 0 0 1 5.85 2.42 8.22 8.22 0 0 1 2.42 5.86c0 4.56-3.71 8.26-8.27 8.26zm4.54-6.19c-.25-.13-1.48-.73-1.71-.81-.23-.09-.4-.13-.57.13-.17.25-.65.81-.8.97-.15.17-.3.19-.55.06-.25-.13-1.05-.39-2-1.24-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.01-.39.11-.52.12-.11.25-.3.38-.45.12-.15.16-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.87-.2-.49-.41-.42-.57-.43h-.49c-.17 0-.45.06-.68.32-.23.25-.89.87-.89 2.12s.91 2.46 1.04 2.63c.13.17 1.79 2.73 4.33 3.83.61.26 1.08.42 1.45.54.61.19 1.16.16 1.6.1.49-.07 1.48-.61 1.69-1.2.21-.59.21-1.1.15-1.2-.06-.1-.23-.16-.49-.29z"/>
      </svg>
    </a>
  );
}

export default WhatsAppChat;
