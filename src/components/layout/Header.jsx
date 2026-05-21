import { Search } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-[#f5f7fb] border-b border-gray-200 px-6 py-4">
      <div className="max-w-[1180px] mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Search Bar */}
        <div className="relative w-full max-w-[550px]">
          <input
            type="text"
            placeholder="Find influencers to collaborate with"
            className="w-full border border-blue-500 rounded-md pl-4 pr-10 py-2.5 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
          />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          
          {/* Upgrade Button */}
          <button className="bg-[#EAB345] hover:bg-[#d9a33d] transition text-white px-4 py-2 rounded-md text-[14px] font-medium flex items-center gap-2">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              {/* Sparkles */}
              <path d="M12 2v2" />
              <path d="M5.5 4.5l1.5 1.5" />
              <path d="M18.5 4.5l-1.5 1.5" />
              {/* Diamond Body */}
              <path d="M7 9h10l4 4.5-9 8.5-9-8.5 4-4.5z" />
              <path d="M3 13.5h18" />
              <path d="M7 9l5 4.5 5-4.5" />
              <path d="M8.5 13.5L12 22l3.5-8.5" />
            </svg>
            Upgrade
          </button>

          {/* Create Campaign Button */}
          <button className="bg-[#4478F6] hover:bg-[#3865d4] transition text-white px-4 py-2 rounded-md text-[14px] font-medium flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Create Campaign
          </button>

          {/* Profile / Menu Toggle */}
          <button className="flex items-center gap-3 bg-white border border-gray-200 rounded-full p-1.5 pr-4 hover:bg-gray-50 transition ml-2 shadow-sm">
            <div className="w-[34px] h-[34px] rounded-full bg-[#9bb6f7] flex items-center justify-center overflow-hidden">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#4b7cf6" xmlns="http://www.w3.org/2000/svg" style={{marginTop: '4px'}}>
                <circle cx="12" cy="8" r="4.5" />
                <path d="M3.5 22c0-5 4.5-8 8.5-8s8.5 3 8.5 8" />
              </svg>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1f2937" strokeWidth="2.5" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

        </div>
      </div>
    </header>
  );
}