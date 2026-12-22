
'use client'

import { Star } from "lucide-react";
import Link from "next/link";
const categories = [
  "Accommodation",
  "Destination",
  "Meals",
  "Transport",
  "Overall",
  "Value for Money",
];

export default function Review() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 mt-8 rounded-lg border border-gray-200 p-6">

      <h1 className="mb-4 text-2xl text-[30px]">
        Tour Review Scores And Score Breakdown
      </h1>

      <p className="mb-8 leading-7 text-gray-600">
        I should be incapable of drawing a single stroke at the present
        moment; and yet I feel that I never was a greater artist than now.
        When, while the lovely valley teems with vapour around me.
      </p>

      {/* Rating Summary */}
      <section className="mt-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[180px_1fr]">

          <div className="flex flex-col items-center justify-center">
            <h2 className="text-5xl font-bold">10.0</h2>
            <p className="mt-2 text-gray-600">☻ Superb</p>
          </div>

          <div className="flex flex-col gap-6">
            {categories.map((item) => (
              <div key={item}>
                <div className="mb-2 flex justify-between font-semibold">
                  <span>{item}</span>
                  <span>100%</span>
                </div>

                <div className="h-3 w-full bg-gray-200">
                  <div className="h-3 w-full bg-[#c5a15d]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="mt-16">

        <div className="flex flex-col gap-8">

          {/* Review 1 */}
          <div className="flex gap-6 mb-4 border-b border-gray-300 pb-6 ">
            <img
              src="/images/reviewer.png"
              alt="Customer"
              className="h-24 w-24 rounded-lg object-cover"
            />

            <div>
              <h3 className="font-semibold">John Doe</h3>
              <p className="mt-1 text-[#c5a15d]">
                February 8, 2020 at 11:51 am
              </p>

              <div className="mt-2 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={17}
                    fill="#c5a15d"
                    color="#c5a15d"
                  />
                ))}
              </div>

              <p className="mt-4 leading-7 text-gray-700">
                I should be incapable of drawing a single stroke at the
                present moment; and yet I feel that I never was a greater
                artist than now. When, while the lovely valley teems
                with vapour around me.
              </p><br></br>
              
          {/* Category Star Ratings */}
   <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
  {categories.map((item) => (
    <div
      key={item}
     className="flex items-center gap-2"
    >
      <span  className="whitespace-nowrap">{item}</span>

      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={10}
            fill="#c5a15d"
            color="#c5a15d"
          />
        ))}
      </div>
    </div>
  ))}
</div>
</div>

          </div>
         
           {/* Review 2 */}
          <div className="flex gap-6 mb-4 border-b border-gray-300 pb-6">
            <img
              src="/images/reviewer.png"
              alt="Customer"
              className="h-24 w-24 rounded-lg object-cover"
            />

            <div>
              <h3 className="font-semibold">John Doe</h3>
              <p className="mt-1 text-[#c5a15d]">
                February 8, 2020 at 11:51 am
              </p>

              <div className="mt-2 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={17}
                    fill="#c5a15d"
                    color="#c5a15d"
                  />
                ))}
              </div>

              <p className="mt-4 leading-7 text-gray-700">
                I should be incapable of drawing a single stroke at the
                present moment; and yet I feel that I never was a greater
                artist than now. When, while the lovely valley teems
                with vapour around me.
              </p><br></br>
              
          {/* Category Star Ratings */}
     <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
  {categories.map((item) => (
    <div
      key={item}
     className="flex items-center gap-2"
    >
      <span  className="whitespace-nowrap">{item}</span>

      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={10}
            fill="#c5a15d"
            color="#c5a15d"
          />
        ))}
      </div>
    </div>
  ))}
</div>
          </div>
</div>
        </div>
      </section>

      {/* Post a Comment */}
      <section className="mt-16 ">

        <h2 className="mb-6 text-2xl  text-[30px]">
          Post a Comment
        </h2>

        <form className="flex flex-col gap-6">

          {/* Category Star Ratings */}
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
  {categories.map((item) => (
    <div
      key={item}
     className="flex items-center gap-2"
    >
      <span  className="whitespace-nowrap">{item}</span>

      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={10}
            fill="#c5a15d"
            color="#c5a15d"
          />
        ))}
      </div>
    </div>
  ))}
</div>
             
          

          {/* Personal Information */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <input
              type="text"
              placeholder="Your Name*"
              className="rounded border border-gray-300 px-4 py-3"
            />

            <input
              type="email"
              placeholder="Your Email*"
              className="rounded border border-gray-300 px-4 py-3"
            />

            <input
              type="url"
              placeholder="Website"
              className="rounded border border-gray-300 px-4 py-3"
            />
          </div>

          {/* Comment */}
          <textarea
            placeholder="Your Comment*"
            rows={5}
            className="w-full rounded border border-gray-300 px-4 py-3"
          />

          <button
            type="submit"
            className="w-fit rounded bg-[#c5a15d] px-8 py-3 text-white  hover:bg-black"
          >
            <Link href="/pages/tour/single">
            SUBMIT
            </Link>
          </button>

        </form>
      </section>

    </div>
  );
}
