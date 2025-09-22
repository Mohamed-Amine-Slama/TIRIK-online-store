import React from "react";

const Maps = () => {
  return (
    <div className="w-full pb-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold font-titleFont text-primeColor mb-4">
          Our Location
        </h2>
        <p className="text-lg text-lightText font-bodyFont max-w-2xl mx-auto">
          Visit our showroom and experience our product portfolio firsthand. 
          We're conveniently located and ready to serve you.
        </p>
      </div>
      
      <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="w-full h-96 relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3387.331022374475!2d35.20728!3d31.76904!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDQ2JzA4LjUiTiAzNcKwMTInMjYuMiJF!5e0!3m2!1sen!2s!4v1642000000000!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="TIRIK Location"
          ></iframe>
        </div>
        
        <div className="p-6 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-semibold font-titleFont text-primeColor mb-2">
                Address
              </h3>
              <p className="text-lightText">
                TIRIK Headquarters<br />
                Industrial Zone<br />
                Business District<br />
                City, Country
              </p>
            </div>
            
            <div className="text-center md:text-left">
              <h3 className="text-xl font-semibold font-titleFont text-primeColor mb-2">
                Contact Info
              </h3>
              <p className="text-lightText">
                Phone: +1 (555) 123-4567<br />
                Email: info@tirik.com<br />
                Fax: +1 (555) 123-4568
              </p>
            </div>
            
            <div className="text-center md:text-left">
              <h3 className="text-xl font-semibold font-titleFont text-primeColor mb-2">
                Business Hours
              </h3>
              <p className="text-lightText">
                Monday - Friday: 9:00 AM - 6:00 PM<br />
                Saturday: 10:00 AM - 4:00 PM<br />
                Sunday: Closed
              </p>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200 text-center">
            <button className="bg-primeColor text-white px-8 py-3 font-titleFont font-semibold rounded hover:bg-black transition-colors duration-300">
              Get Directions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Maps;
