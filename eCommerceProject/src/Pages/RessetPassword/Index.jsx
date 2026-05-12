import React from "react";

const ResetPassword = () => {
  return (
    <body className="bg-gradient-to-r from-indigo-800 to-black flex items-center justify-center min-h-screen p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full animate-fade-in">
        <h2 className="text-2xl font-bold text-center text-indigo-800 mb-8">
          Reset Password
        </h2>
        <form id="registrationForm" className="space-y-6" novalidate>
          <div>
            <label
              htmlFor="password"
              className="block text-indigo-900 font-semibold mb-2"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-800 transition-all duration-300"
              placeholder="Enter your password"
              required
            />
            <p className="text-red-500 text-sm mt-2 hidden" id="passwordError">
              Password is required.
            </p>
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="block text-indigo-900 font-semibold mb-2"
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirm-password"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-800 transition-all duration-300"
              placeholder="Confirm your password"
              required
            />
            <p
              className="text-red-500 text-sm mt-2 hidden"
              id="confirmPasswordError"
            >
              Passwords do not match.
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-800 text-white py-3 rounded-lg font-semibold hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-indigo-800 focus:ring-offset-2 transition-all duration-300 transform hover:scale-[1.02]"
          >
            Submit
          </button>
        </form>
      </div>
    </body>
  );
};

export default ResetPassword;
