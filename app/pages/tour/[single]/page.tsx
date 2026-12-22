
'use client'

import Link from "next/link";

import { Mail, Phone } from "lucide-react";
import Footer from "../../../components/Footer";
import { Suspense } from "react";
import ContactBar from "@/app/components/ContactBar";
import { useState } from "react";
import Information from "@/app/components/information";
import TourPlan from "@/app/components/tourplan";
import TourLocation from "@/app/components/location";
import Gallery from "@/app/components/gallery";
import Review from "@/app/components/review";
import Header from "@/app/components/header";

export default function SingleTour() {
    const [activeTab, setActiveTab] = useState("Information");
  return (
    <main className="w-full">
<Suspense fallback={null}>
  <Header />
</Suspense>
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
            Italy
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 lg:grid-cols-[2fr_1fr]">
<div>
        {/* Left Side */}
       <div>
  {/* Navigation */}
  <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200">
    {["Information", "Tour Plan", "Location", "Gallery", "Review"].map((tab) => (
      <button
        key={tab}
        onClick={() => setActiveTab(tab)}
        className={`pb-3 font-semibold ${
          activeTab === tab
            ? "border-b-2 border-[#c5a15d] text-[#c5a15d]"
            : "text-gray-600 hover:text-[#c5a15d]"
        }`}
      >
        {tab}
      </button>
    ))}
  </div>

  {/* Tab Content */}
  <div>
    {activeTab === "Information" && <Information />}
    {activeTab === "Tour Plan" && <TourPlan />}
    {activeTab === "Location" && <TourLocation />}
    {activeTab === "Gallery" && <Gallery />}
    {activeTab === "Review" && <Review />}
  </div>
</div>

          {/* Information Component */}
         
        </div>

        {/* Right Side */}
        <aside>
          <div className="relative z-10 mx-auto -mt-20 w-[90%] max-w-7xl bg-white p-6 shadow-md  border-x-2 border-[#c5a15d] ">
           
          
  
            <h2 className="mb-6 text-2xl font-bold">
              Book This Tour
            </h2>

            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Full Name*"
                className="w-full rounded border border-gray-300 px-4 py-3"
              />

              <input
                type="email"
                placeholder="Email*"
                className="w-full rounded border border-gray-300 px-4 py-3"
              />

              <input
                type="email"
                placeholder="Confirm Email*"
                className="w-full rounded border border-gray-300 px-4 py-3"
              />

              <input
                type="tel"
                placeholder="Phone*"
                className="w-full rounded border border-gray-300 px-4 py-3"
              />

              <input
                type="date"
                className="w-full rounded border border-gray-300 px-4 py-3"
              />

              <input
                type="number"
                placeholder="Ticket Number"
                className="w-full rounded border border-gray-300 px-4 py-3"
              />

              <textarea
                placeholder="Message"
                className="w-full rounded border border-gray-300 px-4 py-3"
                rows={4}
              />

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Check Availability
              </label>

             <button
  type="button"
  onClick={() =>
    document.getElementById("booking-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
  className="w-full bg-[#c5a15d] px-6 py-3 font-semibold text-white hover:bg-black"
>
  <Link href="/pages/tour/single">
  Book Now
  </Link>
</button>
            </div>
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
 
        </aside>

      </section>
<Footer/>
    </main>
    
  );
}
