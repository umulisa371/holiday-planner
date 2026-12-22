
import { MapPin, CalendarDays, Flag, ChevronDown } from "lucide-react";

const months = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December"
];

export default function TravelSearch() {
  return (
    
<div className="relative z-10 mx-auto -mt-20 w-[90%] max-w-7xl bg-white p-6 shadow-md border-x-2 border-[#c5a15d]">
  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
  
        {/* Where To */}
        <div className="relative flex items-center rounded-lg border border-gray-400 px-4">
          <MapPin className="h-6 w-6 shrink-0 text-[#c5a15d]" />
          <input
            type="text"
            placeholder="Where To?"
            className="w-full bg-transparent px-4 py-4 outline-none"
          />
        </div>

        {/* When */}
        <div className="relative flex items-center rounded-lg border border-gray-400 px-4">
          <CalendarDays className="h-6 w-6 shrink-0 text-[#c5a15d]" />
          <select
            defaultValue=""
            className="w-full appearance-none bg-transparent px-4 py-4 pr-8 text-gray-700 outline-none"
          >
            <option value="" disabled>When?</option>
            {months.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 h-5 w-5" />
        </div>

        {/* Travel Type */}
        <div className="relative flex items-center rounded-lg border border-gray-400 px-4">
          <Flag className="h-6 w-6 shrink-0 text-[#c5a15d]" />
          <select
            defaultValue=""
            className="w-full appearance-none bg-transparent px-4 py-4 pr-8 text-gray-700 outline-none"
          >
            <option value="" disabled>Travel Type</option>
            <option value="cultural">Cultural</option>
            <option value="adventure">Adventure</option>
            <option value="historical">Historical</option>
            <option value="discovery">Discovery</option>
            <option value="seaside">Seaside</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 h-5 w-5" />
        </div>

        {/* Find Now */}
        <button className="rounded-lg bg-[#c5a15d] px-6 py-4 font-bold text-white transition hover:bg-[#ae8b49]">
          FIND NOW
        </button>

      </div>
    </div>
  );
}
