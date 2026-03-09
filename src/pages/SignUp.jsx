import { Link } from 'react-router-dom';

export default function SignUp() {
  const accountTypes = [
    {
      id: 'personal',
      title: 'Personal',
      description: 'Trade crypto as an individual.',
      iconUrl: 'https://static-assets.coinbase.com/ui-infra/illustration/v1/pictogram/svg/light/delegate-3.svg',
    },
    {
      id: 'business',
      title: 'Business',
      description: 'For small businesses and startups.',
      iconUrl: 'https://static-assets.coinbase.com/ui-infra/illustration/v1/pictogram/svg/light/holdingCoin-3.svg',
    },
    {
      id: 'institutional',
      title: 'Institutional',
      description: 'Recommended for larger institutions.',
      iconUrl: 'https://static-assets.coinbase.com/ui-infra/illustration/v1/pictogram/svg/light/advancedTradingDesktop-4.svg',
    },
    {
      id: 'developer',
      title: 'Developer',
      description: 'Build onchain using developer tooling.',
      iconUrl: 'https://static-assets.coinbase.com/ui-infra/illustration/v1/pictogram/svg/light/developerPlatformNavigation-2.svg',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FB] flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
      {/* Logo Container */}
      <div className="w-full max-w-2xl mb-12 flex justify-start">
        <Link to="/" className="inline-block hover:opacity-80 transition-opacity" aria-label="Coinbase homepage">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">₿</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">Coinbase</span>
          </div>
        </Link>
      </div>

      <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-[28px] font-semibold text-[#0a0b0d] mb-8 text-center leading-tight">
          What kind of account are you creating?
        </h1>

        <div className="space-y-4">
          {accountTypes.map((type) => (
            <button
              key={type.id}
              className="w-full flex items-center p-5 bg-white border border-[#e2e8f0] rounded-xl hover:border-blue-600 hover:shadow-sm hover:bg-gray-50 transition-all duration-200 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <div className="flex-shrink-0 mr-6">
                <img
                  src={type.iconUrl}
                  alt={`${type.title} icon`}
                  className="w-12 h-12"
                />
              </div>
              <div>
                <h2 className="text-[17px] font-semibold text-[#0a0b0d] mb-1">
                  {type.title}
                </h2>
                <p className="text-[15px] text-[#5c6975]">
                  {type.description}
                </p>
              </div>
              <div className="ml-auto flex-shrink-0">
                <svg
                  className="w-6 h-6 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
