import React from 'react';

function DisCard({ name, companyName, workLocation, phoneNumber, emailAddress }) {
  return (
    <div className="group relative bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-green-900/5 hover:border-green-100 flex flex-col h-full p-2">
      
      {/* Top Section: Branding & Avatar */}
      <div className="relative bg-slate-50 rounded-[2rem] p-6 flex flex-col items-center text-center transition-colors group-hover:bg-green-50/50">
        <div className="absolute top-4 right-4">
           <span className="bg-white/80 px-3 py-1 rounded-full text-[10px] font-bold text-green-700 uppercase tracking-widest border border-green-100">
             Verified
           </span>
        </div>
        
        {/* Profile Initials/Avatar */}
        <div className="w-16 h-16 bg-[#1a4d2e] rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-lg mb-4 transform transition-transform group-hover:scale-110">
          {name.charAt(0)}
        </div>

        <h3 className="text-xl font-black text-gray-900 group-hover:text-green-800 transition-colors">
          {name}
        </h3>
        <p className="text-green-600 font-bold text-xs uppercase tracking-wider mt-1">
          {companyName}
        </p>
      </div>

      {/* Content Body: Contact Details */}
      <div className="p-6 space-y-4 flex-grow">
        
        <div className="space-y-3">
          {/* Location */}
          <div className="flex items-center gap-3 text-gray-500">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm">📍</div>
            <span className="text-sm font-medium">{workLocation}</span>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3 text-gray-500">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm">📞</div>
            <span className="text-sm font-medium">{phoneNumber}</span>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 text-gray-500">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm">✉️</div>
            <span className="text-sm font-medium truncate">{emailAddress}</span>
          </div>
        </div>

        {/* Action Button */}
        <button className="w-full mt-4 bg-white border-2 border-slate-100 text-slate-900 py-3 rounded-2xl font-bold text-sm transition-all hover:bg-[#1a4d2e] hover:text-white hover:border-[#1a4d2e] active:scale-95">
          Contact Distributor
        </button>
      </div>
    </div>
  );
}

export default DisCard;