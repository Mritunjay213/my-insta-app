import React, { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({ identifier: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // New: Loading state

  const isInvalid = formData.identifier === '' || formData.password.length < 6;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate a network request (2 seconds)
    setTimeout(() => {
      setIsLoading(false);
      alert(`Login Successful!\nWelcome, ${formData.identifier}`);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 font-sans text-[#262626]">
      
      {/* 1. LOGIN BOX */}
      <div className="bg-white border border-gray-300 w-full max-w-[350px] p-10 flex flex-col items-center mb-3">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Instagram_logo.svg/1200px-Instagram_logo.svg.png" 
          alt="Instagram" 
          className="mt-4 mb-8 w-44 object-contain"
        />
        
        <form onSubmit={handleLogin} className="w-full flex flex-col gap-2">
          <input
            type="text"
            name="identifier"
            placeholder="Phone number, username, or email"
            className="w-full bg-gray-50 border border-gray-300 rounded-sm p-2 text-xs focus:outline-none focus:border-gray-400"
            onChange={handleChange}
            disabled={isLoading}
          />
          
          <div className="relative w-full">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="w-full bg-gray-50 border border-gray-300 rounded-sm p-2 text-xs focus:outline-none focus:border-gray-400"
              onChange={handleChange}
              disabled={isLoading}
            />
            {formData.password.length > 0 && (
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-semibold"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            )}
          </div>

          <button 
            type="submit"
            disabled={isInvalid || isLoading}
            className={`w-full text-white font-semibold py-1.5 rounded-lg text-sm mt-2 flex items-center justify-center transition-all ${
              isInvalid || isLoading ? 'bg-[#b2dffc]' : 'bg-[#0095f6] hover:bg-[#1877f2]'
            }`}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              'Log In'
            )}
          </button>
        </form>

        <div className="flex items-center w-full my-5">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="mx-4 text-gray-400 text-xs font-semibold">OR</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        <button className="text-[#385185] font-semibold text-sm flex items-center gap-2 mb-4">
          <span className="bg-[#385185] text-white px-1.5 rounded-sm text-[10px]">f</span> 
          Log in with Facebook
        </button>
        <a href="#" className="text-xs text-[#00376b]">Forgot password?</a>
      </div>

      {/* 2. SIGN UP BOX */}
      <div className="bg-white border border-gray-300 w-full max-w-[350px] p-6 text-center mb-3">
        <p className="text-sm">
          Don't have an account? <span className="text-[#0095f6] font-semibold cursor-pointer">Sign up</span>
        </p>
      </div>

      {/* 3. GET THE APP SECTION */}
      <div className="w-full max-w-[350px] flex flex-col items-center p-4">
        <p className="text-sm mb-4">Get the app.</p>
        <div className="flex gap-2 h-10">
          <a href="#" target="_blank">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/640px-Download_on_the_App_Store_Badge.svg.png" 
              alt="App Store" 
              className="h-full object-contain"
            />
          </a>
          <a href="#" target="_blank">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/640px-Google_Play_Store_badge_EN.svg.png" 
              alt="Google Play" 
              className="h-full object-contain"
            />
          </a>
        </div>
      </div>

      {/* 4. FOOTER */}
      <footer className="mt-12 w-full max-w-[1000px] flex flex-col items-center gap-4 px-4 pb-12">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-center">
          {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Instagram Lite', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
            <a key={link} href="#" className="text-xs text-gray-500 hover:underline">
              {link}
            </a>
          ))}
        </div>
        <div className="flex gap-4 mt-2">
          <span className="text-xs text-gray-500">© 2026 Instagram from Meta</span>
        </div>
      </footer>
    </div>
  );
}

export default App;