
"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#35332f] text-white flex w-full flex-col items-center justify-between" >

     
<div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-8 py-16 md:grid-cols-2 lg:grid-cols-3 md:px-16">

  {/* First column - Holiday Planners */}
  <div>
    <h2 className="mb-6 text-2xl font-bold flex gap-6 ">
      Holiday Planners
    </h2>

    <p className="mb-8 leading-8 text-white/90">
      Holiday Planners helps you discover amazing destinations
      and plan memorable journeys. Explore new places and make
      every trip an unforgettable experience.
    </p>

    <h3 className="mb-4 text-xl font-semibold">
      Subscribe to our Newsletter
    </h3>

    <form className="flex flex-col gap-3">
      <input
        type="email"
        placeholder="Enter Your Email"
        className="w-full rounded bg-white px-4 py-3 text-gray-800 outline-none"
      />

      <button
        type="submit"
        className="rounded bg-gray-900 px-6 py-3 font-semibold text-white"
      >
        SUBMIT
      </button>
    </form>
  </div>

  {/* Second column - Navigation */}
  <div>
    <h2 className="mb-6 text-2xl font-bold flex gap-6 border-b border-gray-300 pb-6">
      Navigation
    </h2>

    <ul className="space-y-4 " >
     <li className="font-semibold text-white  text-[#c5a15d]
             hover:text-[#c5a15d]"><Link href="/pages/tour">Home</Link></li>
        
<li className="font-semibold text-white  text-[#c5a15d]
             hover:text-[#c5a15d]"><Link href="/">About</Link></li>
<li className="font-semibold text-white  text-[#c5a15d]
             hover:text-[#c5a15d]"><Link href="/">Destination</Link></li>
<li className="font-semibold text-white  text-[#c5a15d]
             hover:text-[#c5a15d]"><Link href="/pages/tour">Tour</Link></li>
      <li className="font-semibold text-white  text-[#c5a15d]
             hover:text-[#c5a15d]"><Link href="/pages/tour">Blog</Link></li>

<li className="font-semibold text-white  text-[#c5a15d]
             hover:text-[#c5a15d]"><Link href="/">Contact us</Link></li>
    </ul>
  </div>

  {/* Third column - Need Help */}
  <div>
    <h2 className="mb-6 text-2xl font-bold flex gap-6 border-b border-gray-300 pb-6">
      Need Help?
    </h2>

    <ul className="space-y-5">
      <li>
        <p className="text-white/80">Call Us</p>
        <p className="font-semibold text-white  text-[#c5a15d]
             hover:text-[#c5a15d] mb-4 border-l-4 border-white pl-3 text-2xl "> +1 (234) 567-890</p>
      </li>

      <li>
        <p className="text-white/80">Email for Us</p>
        <a
          href="mailto:holidayplanners@gmail.com"
          className="font-semibold text-white  text-[#c5a15d]
             hover:text-[#c5a15d]   mb-4 border-l-4 border-white pl-3 text-2xl "
        >
          holidayplanners@gmail.com
        </a>
      </li>

      <li>
        <p className="text-white/80">Location</p>
        <p  className="font-semibold text-white  text-[#c5a15d]
             hover:text-[#c5a15d]  mb-4 border-l-4 border-white pl-3 text-2xl ">
           Main Street, Victoria 8007.
        </p>
      </li>

      <li>
        <p className="mb-3 text-white/80">Follow us</p>

        <div className="flex gap-5 text-xl">
          {/* We'll add social media icons here next */}
          <span  className="font-semibold text-white  text-[#c5a15d]
             hover:text-[#c5a15d]">f</span>
          <span  className="font-semibold text-white  text-[#c5a15d]
             hover:text-[#c5a15d]">𝕏</span>
          <span  className="font-semibold text-white  text-[#c5a15d]
             hover:text-[#c5a15d]">◎</span>
        </div>
      </li>
    </ul>
  </div>
{/* Footer Bottom */}

</div>

{/* Footer Bottom */}
<div className="mt-10 w-full border-t border-gray-500 px-6 py-6">
  <div className="flex w-full flex-col items-center justify-between gap-4 text-sm text-gray-300 md:flex-row">

    <p>
      Copyright © 2021{" "}
      <a
        href="https://themeforest.net/user/geekcodelab"
        className="font-semibold text-[#c5a15d] hover:underline"
      >
        Geek Code Lab
      </a>
      . All Rights Reserved.
    </p>

    <div className="flex flex-wrap justify-center gap-1">
      <a href="#" className="hover:text-[#c5a15d]">Privacy Policy</a>
      <a href="#" className="hover:text-[#c5a15d]">|Terms of Use</a>
      <a href="#" className="hover:text-[#c5a15d]">|Cookie Policy</a>
    </div>

  </div>
</div>
    </footer>
  );
}
