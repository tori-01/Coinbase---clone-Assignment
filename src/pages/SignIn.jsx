import { Link } from 'react-router-dom';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export default function SignIn() {
  return (
    <div className="min-h-screen bg-[#F7F9FB] flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
      {/* Search & Header Space */}
      <div className="w-full max-w-[480px] mb-8 flex justify-between items-center">
        {/* Fake logo or header links if we wanted standard Coinbase layout, but let's closely match the signin page which is centered */}
      </div>

      <div className="w-full max-w-[480px] bg-white pt-10 pb-12 px-8 sm:px-12 rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 relative">

        {/* Coinbase Logo */}
        <div className="flex justify-center mb-8">
          <Link to="/" className="inline-block hover:opacity-80 transition-opacity" aria-label="Coinbase homepage">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">₿</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">Coinbase</span>
            </div>
          </Link>
        </div>

        <h1 className="text-[28px] font-bold text-[#0a0b0d] mb-8 text-center leading-tight">
          Sign in to Coinbase
        </h1>

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1">
            <label htmlFor="email" className="block text-sm font-semibold text-gray-900">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="Your email address"
              className="w-full h-14 bg-white border-gray-300 rounded-xl px-4 py-3 placeholder-gray-500 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 text-[16px]"
              autoComplete="email"
              required
            />
          </div>

          <Button type="submit" fullWidth className="h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-[100px] text-[16px] font-semibold transition-colors duration-200 mt-2 shadow-none">
            Continue
          </Button>
        </form>

        <div className="my-8 flex items-center">
          <div className="flex-1 border-t border-gray-200"></div>
          <div className="px-4 text-[13px] text-gray-500 font-semibold tracking-wide bg-white">OR</div>
          <div className="flex-1 border-t border-gray-200"></div>
        </div>

        <div className="space-y-3">
          <Button variant="outline" fullWidth className="h-14 border-gray-300 hover:bg-gray-50 text-gray-900 rounded-[100px] text-[16px] font-semibold flex items-center justify-center gap-3">
            Sign in with Passkey
          </Button>

          <Button variant="outline" fullWidth className="h-14 border-gray-300 hover:bg-gray-50 text-gray-900 rounded-[100px] text-[16px] font-semibold flex items-center justify-center gap-3">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Sign in with Google
          </Button>

          <Button variant="outline" fullWidth className="h-14 border-gray-300 hover:bg-gray-50 text-gray-900 rounded-[100px] text-[16px] font-semibold flex items-center justify-center gap-3">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.365 7.172c-.015-.027-.33-.55-.664-1A5.397 5.397 0 0014.28 4.79c-1.077-.732-2.313-.889-2.399-.9-.057 1.259.431 2.502 1.348 3.44.757.777 1.838 1.295 2.924 1.488.026.005.07.014.126.026.008-.426-.002-1.067-.282-1.649l.368-.023zM21 14.275c-.328 1.408-1.579 3.551-2.822 5.368-.971 1.422-1.895 2.723-3.235 2.748h-.022c-.689-.015-1.341-.219-1.956-.411-.796-.248-1.551-.483-2.355-.483-.804 0-1.558.235-2.353.483-.615.192-1.268.396-1.959.412h-.021c-1.34-.025-2.264-1.326-3.235-2.748-1.801-2.628-3.414-6.402-3.136-9.588.192-2.225 1.284-4.225 3.012-5.52.022-.016 1.402-1.002 3.236-1.002.834 0 1.638.256 2.396.495.617.195 1.192.378 1.657.378.464 0 1.04-.183 1.657-.378.757-.239 1.562-.495 2.395-.495.836 0 1.93.205 2.964.832 1.21.733 2.146 1.884 2.571 2.533-.024.015-1.429.932-2.08 2.368-.868 1.912-.132 3.731.258 4.316.326.491 1.432 2.053 3.328 1.953l-.3.94z" />
            </svg>
            Sign in with Apple
          </Button>
        </div>

        <div className="mt-8 text-center text-sm">
          <p className="text-gray-900 font-medium">Don't have an account?{' '}
            <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
              Sign up
            </Link>
          </p>
        </div>

      </div>

      <div className="w-full max-w-[480px] mt-6 text-center text-[13px] text-gray-500 max-w-sm">
        <p>Not your device? Use a private window. See our{' '}
          <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
          {' '}for more info.
        </p>
      </div>

    </div>
  );
}
