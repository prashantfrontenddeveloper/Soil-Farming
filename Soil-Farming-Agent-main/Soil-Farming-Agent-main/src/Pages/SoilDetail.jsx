import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Context } from "../Context/Context";

function SoilDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { soilsData } = useContext(Context);

  const soil = soilsData.find((item) => item.id === id);

  if (!soil) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 ">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Soil Not Found</h1>
          <button
            onClick={() => navigate("/soil")}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Back to Soils
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-24 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate("/soil")}
          className="mb-6 cursor-pointer flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Soils
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Image Section */}
          <div className="relative w-full h-96 overflow-hidden">
            <img
              src={soil.imageUrl}
              alt={soil.title}
              className="w-full h-full object-cover"
            />
            {/* Category Badge */}
            <div className="absolute top-6 left-6">
              <span className="inline-block px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-full capitalize">
                {soil.category}
              </span>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8 sm:p-12">
            {/* Title */}
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              {soil.title}
            </h1>

            {/* Divider */}
            <div className="w-16 h-1 bg-blue-600 rounded mb-8"></div>

            {/* Short Description */}
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {soil.description}
            </p>

            {/* Full Details Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Detailed Information</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {soil.fullDetails}
              </p>
            </div>

            {/* Additional Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Category</h3>
                <p className="text-gray-700 capitalize">{soil.category}</p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-green-900 mb-3">Type</h3>
                <p className="text-gray-700">{soil.title}</p>
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-12">
              <button
                onClick={() => navigate("/soil")}
                className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 w-full sm:w-auto"
              >
                Explore More Soils
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SoilDetail;
