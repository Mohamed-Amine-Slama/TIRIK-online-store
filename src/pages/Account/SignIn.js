import React from "react";
import { Link } from "react-router-dom";

const SignIn = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <div className="text-center">
          <Link to="/">
            <img src="/logo.jpg" alt="TIRIK Logo" className="w-28 h-28 object-cover mx-auto mb-8" />
          </Link>
          <div className="bg-primeColor text-white p-12 rounded-lg">
            <h1 className="text-4xl font-titleFont font-bold mb-4">Coming Soon</h1>
            <p className="text-lg mb-6">
              User authentication and login functionality will be available soon. 
            </p>
            <div className="text-left space-y-2 mb-6">
              <p className="text-sm">Features coming soon:</p>
              <ul className="text-sm ml-4 space-y-1">
                <li>• Secure user login</li>
                <li>• Password recovery</li>
                <li>• Account management</li>
                <li>• Order history</li>
              </ul>
            </div>
            <p className="text-base">
              Please check back later for updates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SignIn;
