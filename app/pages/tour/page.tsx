
'use client'
import Footer from "../../components/Footer"
import Header from "@/app/components/header";
import { MapPin, CalendarDays, ChevronDown } from "lucide-react";
import { Mail, Phone } from "lucide-react";
import Link from "next/link"
import { useEffect, useState } from "react";
const months = [

  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December"
];
const tours = [
  {
    id: 1,
    title: "Explore Beautiful Destinations",
    description: "Discover amazing places and enjoy unforgettable travel experiences.",
    image: "/images/image1.png",
    duration: 5,
    group: 10,
    price: 450,
  },
  {
    id: 2,
    title: "Adventure Around the World",
    description: "Experience exciting adventures and explore beautiful landscapes.",
    image: "/images/image2.png",
    duration: 7,
    group: 12,
    price: 650,
  },
  {
    id: 3,
    title: "Discover New Experiences",
    description: "Enjoy a memorable journey with carefully planned travel experiences.",
    image: "/images/image3.png",
    duration: 4,
    group: 8,
    price: 350,
  },
];
 
export default function TourList() {
   const [selectedDuration, setSelectedDuration] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [minPrice, setMinPrice] = useState("");
const [maxPrice, setMaxPrice] = useState("");

  // Read the search value sent from the Header
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const search = params.get("search") || "";

    setSearchTerm(search);
  }, []);

  // Filter tours using the search value
 const filteredTours = tours.filter((tour) => {
  const matchesSearch =
    tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tour.description.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesDuration =
    selectedDuration === "" ||
    (selectedDuration === "1" && tour.duration === 1) ||
    (selectedDuration === "2-4" && tour.duration >= 2 && tour.duration <= 4) ||
    (selectedDuration === "5-7" && tour.duration >= 5 && tour.duration <= 7) ||
    (selectedDuration === "7+" && tour.duration > 7);
const matchesMinPrice =
  minPrice === "" || tour.price >= Number(minPrice);

const matchesMaxPrice =
  maxPrice === "" || tour.price <= Number(maxPrice);
  return matchesSearch && matchesDuration && matchesMinPrice && matchesMaxPrice;
});
  
  return (
    <main className="w-full">
 <Header />
   
      {/* Tour Banner */}
      <section className="relative h-[500px] w-full">
        <img
          src="/images/image3.png"
          alt="Tour destinations"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 flex h-full items-center justify-center">
          <h1 className="text-5xl font-semibold text-white md:text-7xl">
            Tour List
          </h1>
        </div>
      </section>

      {/* Sorting and tour content */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 lg:grid-cols-[2fr_1fr]">

        {/* Left side */}
        <div>
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3">

  <span className="font-semibold text-gray-700">
    Sorted By:
  </span>
<select
  value={selectedDuration}
  onChange={(e) => setSelectedDuration(e.target.value)}
  className="w-full appearance-none bg-transparent px-4 py-4 pr-8 text-gray-700 outline-none"
>
  <option value="">Any Duration</option>
  <option value="1">1 Day Tour</option>
  <option value="2-4">2–4 Days Tour</option>
  <option value="5-7">5–7 Days Tour</option>
  <option value="7+">7+ Days Tour</option>
</select>

  <select className="rounded border border-gray-300 px-4 py-3">
    <option>Descending</option>
    <option>Ascending</option>
  </select>

</div>

          {/* Tour cards will go here */}
   <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

  {filteredTours.length > 0 ? (
    filteredTours.map((tour) => (
      <div
        key={tour.id}
        className="overflow-hidden rounded-lg bg-white shadow-md"
      >
        <img
          src={tour.image}
          alt={tour.title}
          className="h-56 w-full object-cover"
        />

        <div className="p-5">
          <h3 className="text-xl font-bold">{tour.title}</h3>

          <p className="mt-2 text-gray-600">
            {tour.description}
          </p>

          <div className="mt-4 flex justify-between text-sm text-gray-500">
            <span>{tour.duration} Days</span>
            <span>Group: {tour.group}</span>
          </div>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-xl font-bold text-[#c5a15d]">
              ${tour.price}
            </span>

            <Link
              href="/pages/tour/single"
              className="rounded bg-[#c5a15d] px-4 py-2 text-white"
            >
              BOOK NOW
            </Link>
          </div>
        </div>
      </div>
    ))
  ) : (
    <p className="col-span-full py-8 text-center text-gray-500">
      No tours found. Try another search.
    </p>
  )}

</div>

       </div>

        {/* Right side */}
        <aside>
          <section>

          <div className="relative z-10 mx-auto -mt-20 w-[90%] max-w-7xl bg-white p-6 shadow-md  border-x-2 border-[#c5a15d]  ">
          <h2 className="mb-6 text-2xl font-bold">Find Your Tour</h2>

          <form className="flex flex-col gap-4">
          <input
  type="text"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  placeholder="Search for a tour..."
  className="rounded border border-gray-300 px-4 py-3"
/>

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
                   
                   <label>Duration</label>
                   <div className="relative flex items-center rounded-lg border border-gray-400 px-4">
                    
                     <select
            defaultValue=""
            className="w-full appearance-none bg-transparent px-4 py-4 pr-8 text-gray-700 outline-none"
          >
            <option value="" disabled>Any</option>
            <option value="cultural">1 Day Tour</option>
            <option value="adventure">2-4 Days Tour</option>
            <option value="historical">5-7 Days Tour</option>
            <option value="discovery">7 +Days Tour</option>
              
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 h-5 w-5" />
        
                   </div>
                  <div className="flex items-center gap-4">
  {/* Min Price */}
  <div className="flex w-1/2 flex-col gap-2">
    <label>Min Price</label>
 <input
  type="number"
  value={minPrice}
  onChange={(e) => setMinPrice(e.target.value)}
  placeholder="Min Price"
  className="w-full rounded border border-gray-300 px-3 py-3"
/>
  </div>

  {/* Max Price */}
  <div className="flex w-1/2 flex-col gap-2">
    <label>Max Price</label>
  <input
  type="number"
  value={maxPrice}
  onChange={(e) => setMaxPrice(e.target.value)}
  placeholder="Max Price"
  className="w-full rounded border border-gray-300 px-3 py-3"
/>
  </div>
</div>
<div className="flex flex-col gap-3">
  {["Cultural", "Adventure", "Historical", "Discovery", "Seaside"].map((category) => (
    <label key={category} className="flex items-center gap-2">
      <input
        type="checkbox"
        className="h-4 w-4 accent-[#c5a15d]"
      />
      <span>{category}</span>
    </label>
  ))}
</div>
             <Link
  href="/pages/tour/single"
  className="rounded bg-[#c5a15d] px-4 py-2 text-white hover:border-l-amber-900"
>
  BOOK NOW
</Link>
          </form>
          </div>

          <div className="mt-8 rounded-lg border border-gray-200 p-6">
  <h2 className="mb-6 text-2xl font-bold">
    | WHY BOOK WITH US?
  </h2>

  <div className="flex flex-col gap-4 text-gray-600">
    {[
      "Best Price Guarantee",
      "Customer care available 24/7",
      "Free Travel Insurance",
      "Hand-picked Tours & Activities",
    ].map((benefit) => (
      <p key={benefit} className="flex items-center gap-2">
        <span className="text-[#c5a15d]">›</span>
        {benefit}
      </p>
    ))}
  </div>
</div>

<div className="mt-8 rounded-xl border border-gray-200 bg-[#c5a15d] p-6 text-white shadow-lg">

  <h2 className="mb-4 border-l-4 border-white pl-3 text-2xl font-bold">
    Get a Question?
  </h2>

  <p className="mb-6 leading-relaxed">
    Do not hesitate to give us a call. We are an expert team
    and we are happy to talk to you.
  </p>

  {/* Email */}
  <div className="mb-5 flex items-center gap-4">
    <div className="rounded-full bg-white p-3 text-[#c5a15d]">
      <Mail size={22} />
    </div>
    <div>
      <p className="text-sm text-white/80">Email us</p>
      <span className="font-semibold">
        holidayplanners@gmail.com
      </span>
    </div>
  </div>

  {/* Phone */}
  <div className="flex items-center gap-4">
    <div className="rounded-full bg-white p-3 text-[#c5a15d]">
      <Phone size={22} />
    </div>
    <div>
      <p className="text-sm text-white/80">Call us</p>
      <span className="font-semibold">
        +1 (234) 567-890
      </span>
    </div>
  </div>

</div>

 </section>
        </aside>


 
      </section>
      <Footer/>
    </main>
  );
}
