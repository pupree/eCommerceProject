import React from "react";

const ProductDetailsSkeletion = () => {
  return (
    <div>
      <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <div className="w-11/12 max-w-7xl bg-white rounded-lg shadow p-5 animate-pulse">
          {/* <!-- Breadcrumb --> */}
          <div className="flex items-center space-x-2 mb-6">
            <div className="w-16 h-6 bg-gray-300 rounded"></div>
            <div className="w-6 h-6 bg-gray-300 rounded"></div>
            <div className="w-6 h-6 bg-gray-300 rounded"></div>
          </div>

          {/* <!-- Main Content --> */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* <!-- Left Section --> */}
            <div className="space-y-4">
              <div className="aspect-square bg-gray-300 rounded"></div>
              <div className="flex space-x-2">
                <div className="w-20 h-20 bg-gray-300 rounded"></div>
                <div className="w-20 h-20 bg-gray-300 rounded"></div>
                <div className="w-20 h-20 bg-gray-300 rounded"></div>
              </div>
            </div>

            {/* <!-- Right Section --> */}
            <div className="space-y-4">
              <div className="w-3/4 h-6 bg-gray-300 rounded"></div>
              <div className="w-1/2 h-6 bg-gray-300 rounded"></div>
              <div className="w-full h-24 bg-gray-300 rounded"></div>

              {/* <!-- Colors --> */}
              <div className="space-y-2">
                <div className="w-1/4 h-6 bg-gray-300 rounded"></div>
                <div className="flex space-x-2">
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                </div>
              </div>

              {/* <!-- Sizes --> */}
              <div className="space-y-2">
                <div className="w-1/4 h-6 bg-gray-300 rounded"></div>
                <div className="flex space-x-2">
                  <div className="w-10 h-10 bg-gray-300 rounded"></div>
                  <div className="w-10 h-10 bg-gray-300 rounded"></div>
                  <div className="w-10 h-10 bg-gray-300 rounded"></div>
                  <div className="w-10 h-10 bg-gray-300 rounded"></div>
                </div>
              </div>

              {/* <!-- Actions --> */}
              <div className="space-y-2">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-300 rounded"></div>
                  <div className="w-12 h-12 bg-gray-300 rounded"></div>
                  <div className="w-32 h-12 bg-gray-300 rounded"></div>
                </div>
                <div className="w-full h-6 bg-gray-300 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsSkeletion;
