import React, { useState } from 'react';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    
    // Basic validation
    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // alert('Login successful!');
      // Navigate to dashboard here
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020C14] px-4 font-sans">
      {/* The Card with the Glowing Green Shadow 
        box-shadow creates the neon effect seen in your mockup
      */}
      <div 
        className="w-full max-w-md bg-[#05131E] rounded-xl p-8 sm:p-10 relative"
        style={{
          boxShadow: '0 0 40px rgba(0, 200, 83, 0.15), inset 0 0 10px rgba(0, 200, 83, 0.05)',
          border: '1px solid rgba(0, 200, 83, 0.1)'
        }}
      >
        {/* LOGO SECTION */}
        <div className="flex flex-col items-center justify-center mb-10">
          {/* SVG Logo Approximation of the 3 leaves */}
          <div className="w-16 h-16 mb-3">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 15 C 65 15, 80 30, 80 50 C 80 50, 65 40, 50 40 C 35 40, 20 50, 20 50 C 20 30, 35 15, 50 15 Z" fill="#00C853" opacity="0.9"/>
              <path d="M80 50 C 80 70, 65 85, 50 85 C 50 85, 55 70, 45 60 C 35 50, 20 50, 20 50 C 35 65, 55 75, 80 50 Z" fill="#00E676" opacity="0.9"/>
              <path d="M20 50 C 20 70, 35 85, 50 85 C 50 85, 45 70, 55 60 C 65 50, 80 50, 80 50 C 65 65, 45 75, 20 50 Z" fill="#69F0AE" opacity="0.9"/>
            </svg>
          </div>
          <h1 className="text-2xl font-black tracking-widest text-white">
            <span className="text-gray-400">GREEN</span>
            <span className="text-[#00C853]">SORT</span>
          </h1>
          <p className="text-xs text-gray-500 mt-1 tracking-widest uppercase">Admin Portal</p>
        </div>

        {/* ERROR MESSAGE (Hidden by default) */}
        {error && (
          <div className="mb-6 p-3 bg-red-900/30 border border-red-500/50 rounded text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        {/* LOGIN FORM */}
        <form onSubmit={handleLogin} className="space-y-6">
          
          {/* USERNAME INPUT */}
          <div>
            <label className="block text-[#00C853] text-sm font-semibold mb-2" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#030A10] text-gray-200 px-4 py-3 rounded border border-transparent focus:border-[#00C853]/50 focus:outline-none focus:ring-1 focus:ring-[#00C853]/50 transition-colors"
              placeholder="Enter admin username"
              autoComplete="username"
            />
          </div>

          {/* PASSWORD INPUT */}
          <div>
            <label className="block text-[#00C853] text-sm font-semibold mb-2" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#030A10] text-gray-200 px-4 py-3 rounded border border-transparent focus:border-[#00C853]/50 focus:outline-none focus:ring-1 focus:ring-[#00C853]/50 transition-colors pr-10"
                placeholder="••••••••"
                autoComplete="current-password"
              />
              {/* EYE ICON FOR PASSWORD VISIBILITY */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-[#00C853] transition-colors"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                )}
              </button>
            </div>
          </div>

          {/* ADDITIONAL OPTIONS */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center text-gray-400 cursor-pointer hover:text-gray-300">
              <input type="checkbox" className="mr-2 accent-[#00C853] bg-[#030A10] border-gray-600 rounded" />
              Remember me
            </label>
            <a href="#" className="text-[#00C853] hover:text-[#00E676] hover:underline transition-all">
              Forgot Password?
            </a>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#00C853] hover:bg-[#00E676] text-[#020C14] font-bold py-3 px-4 rounded transition-colors duration-200 mt-4 flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-[#020C14]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Authenticating...
              </>
            ) : (
              'Login'
            )}
          </button>
          
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;