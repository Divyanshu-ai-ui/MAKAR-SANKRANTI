interface RegistrationSectionProps {
  googleFormUrl: string;
}

export function RegistrationSection({ googleFormUrl }: RegistrationSectionProps) {
  const generateQRCodeURL = (url: string) => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
  };

  const handleRegisterClick = () => {
    window.open(googleFormUrl, '_blank');
  };

  return (
    <div className="text-center">
      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-8">
        Join the Celebration
      </h3>

      <div className="flex flex-col items-center gap-8">
        <div>
          <p className="text-sm text-gray-600 mb-4 font-semibold uppercase tracking-wide">Scan to Register</p>
          <div className="flex justify-center">
            <div className="bg-white p-4 rounded-2xl shadow-lg border-4 border-orange-300 transform transition-transform hover:scale-105 duration-300">
              <img
                src={generateQRCodeURL(googleFormUrl)}
                alt="Registration QR Code - Scan to register for Makar Sankranti Mela 2026"
                className="w-48 h-48 md:w-56 md:h-56"
                width={200}
                height={200}
              />
            </div>
          </div>
        </div>

        <div className="w-full md:flex md:items-center md:justify-center">
          <span className="hidden md:inline text-gray-400 mx-4">OR</span>
          <button
            onClick={handleRegisterClick}
            className="w-full md:w-auto bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-lg md:text-xl px-10 md:px-12 py-4 md:py-5 rounded-full shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-3xl active:scale-95 focus:outline-none focus:ring-4 focus:ring-orange-300"
            aria-label="Click to register for Makar Sankranti Mela 2026"
          >
            Register Now
          </button>
        </div>

        <p className="text-gray-600 text-sm md:text-base max-w-md leading-relaxed">
          Join us for a celebration of tradition, culture, and community at Makar Sankranti Mela 2026
        </p>
      </div>
    </div>
  );
}
