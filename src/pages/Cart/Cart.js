import React from "react";
import Breadcrumbs from "../../components/pageProps/Breadcrumbs";

const Cart = () => {
  return (
    <div className="max-w-container mx-auto px-4">
      <Breadcrumbs title="Cart" />
      <div className="w-full h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-titleFont font-bold text-primeColor mb-8">
            Coming Soon
          </h1>
          <p className="text-xl text-gray-600 font-titleFont mb-4">
            Shopping cart functionality will be available soon.
          </p>
          <p className="text-base text-gray-500 font-titleFont">
            Please check back later for updates.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
