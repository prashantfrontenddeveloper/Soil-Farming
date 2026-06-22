import React from 'react';
import { useNavigate } from 'react-router-dom';

const Card = ({ category, title, description, imageUrl, soilId }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    if (soilId) {
      navigate(`/soil/${soilId}`);
    }
  };

  return (
    /* Changed max-w-sm to w-full. 
       Added max-w-md for larger screens to prevent the card from becoming too wide in a single column.
    */
    <div onClick={handleCardClick} className="group w-full max-w-[20rem] mx-auto bg-white/80 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden p-2 transition-all hover:shadow-md cursor-pointer">
      
      {/* Top Image Section - Aspect ratio stays consistent on all screens */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem]">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content Section - Responsive padding */}
      <div className="px-5 py-5 sm:px-6 sm:py-6">
        
        {/* Category Tag */}
        <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 text-[10px] sm:text-xs font-semibold rounded-full mb-3 sm:mb-4">
          {category}
        </span>

        {/* Title & Arrow */}
        <div className="flex justify-between items-start gap-2 mb-2 sm:mb-3">
          {/* Responsive font size: text-lg on mobile, text-xl on desktop */}
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">
            {title}
          </h2>
          <span className="shrink-0 text-slate-900 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </span>
        </div>

        {/* Description - Clamped to 2 lines to keep card heights uniform */}
        <p className="text-gray-500 text-xs sm:text-sm leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>
    </div>
  );
};

export default Card;