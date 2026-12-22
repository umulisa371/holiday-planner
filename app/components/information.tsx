
'use client'
import {
  Clock,
  Users,
  UserPlus,
  MapPin,
  Sun
} from "lucide-react";
import ImageSlider from "./ImageSlider";
export default function information(){
    return(
        

<section className="mx-auto max-w-7xl px-6 py-10">

  {/* Title and Price */}
   <div className="mt-8 rounded-lg border border-gray-200 p-6">
  <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between ">

    <h1 className="max-w-3xl text-3xl leading-relaxed md:text-5xl">
      A wonderful serenity has taken possession of my entire soul
    </h1>

    <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full bg-[#c5a15d] text-white">
      <span className="text-2xl font-bold">$1200</span>
      <span className="mt-2 border-t border-white pt-2 text-sm">
        Per Person
      </span>
    </div>

  </div>

  {/* Discount */}
  <div className="mt-4 flex justify-end">
    <div className="rounded-b-xl bg-gray-900 px-5 py-3 text-center text-white">
      <p className="text-sm">22%</p>
      <p className="text-lg font-bold">Off</p>
    </div>
  </div>
 
 {/* Tour Information */}

  <div className="mt-8 grid grid-cols-2 gap-6 bg-[#c5a15d] px-6 py-7 text-center text-white md:grid-cols-5">

    <div className="flex flex-col items-center gap-2">
      <Clock size={32} />
      <strong>2 days</strong>
    </div>

    <div className="flex flex-col items-center gap-2">
      <Users size={32} />
      <strong>6 People</strong>
    </div>

    <div className="flex flex-col items-center gap-2">
      <UserPlus size={32} />
      <strong>18</strong>
    </div>

    <div className="flex flex-col items-center gap-2">
      <MapPin size={32} />
      <strong>Greece</strong>
    </div>

    <div className="flex flex-col items-center gap-2">
      <Sun size={32} />
      <strong>Discovery</strong>
    </div>
    </div>
    <section className="mx-auto max-w-7xl px-6 py-12">
<div>
<p> I should be incapable of drawing a single stroke at the present moment; and yet I feel that I never was a greater artist than now. When, while the lovely valley teems with vapour around me, and the meridian sun strikes the upper surface of the impenetrable foliage of my trees, and but a few stray gleams.</p>
<p>I should be incapable of drawing a single stroke at the present moment; and yet I feel that I never was a greater artist than now. When, while the lovely valley teems with vapour around me, and the meridian sun strikes the upper surface of the impenetrable foliage of my trees, and but a few stray gleams steal into the inner sanctuary, I throw myself down among the tall grass by the trickling stream; and, as I lie close to the earth, a thousand unknown plants are noticed by me: when I hear the buzz of the little world among the stalks, and grow familiar with the countless indescribable forms of the insects and flies, then I feel the presence of the Almighty, who formed us in his own image, and the breath</p>


</div><br></br>
<section className="w-full px-6 pb-10">
  <video
    controls
    muted
    playsInline
    className="h-[400px] w-full rounded-lg object-cover"
  >
    <source src="/video/travell.mp4" type="video/mp4" />
    Your browser does not support the video.
  </video>
</section>


  <div className="grid grid-cols-1 md:grid-cols-2">

  {/* Destination */}
  <div className="border-t border-gray-300 py-6">
    <h3 className="text-xl font-bold">Destination</h3>
  </div>
  <div className="border-t border-gray-300 py-6">
    <a href="#" className="text-[#c5a15d] hover:underline">Greece</a>
  </div>

  {/* Departure */}
  <div className="border-t border-gray-300 py-6">
    <h3 className="text-xl font-bold">Departure</h3>
  </div>
  <div className="border-t border-gray-300 py-6">
    <p className="text-gray-600">Lorem Ipsum</p>
  </div>

  {/* Departure Time */}
  <div className="border-t border-gray-300 py-6">
    <h3 className="text-xl font-bold">Departure Time</h3>
  </div>
  <div className="border-t border-gray-300 py-6">
    <p className="text-gray-600">9:15 AM To 9:30 AM.</p>
  </div>

  {/* Return Time */}
  <div className="border-t border-gray-300 py-6">
    <h3 className="text-xl font-bold">Return Time</h3>
  </div>
  <div className="border-t border-gray-300 py-6">
    <p className="text-gray-600">Approximately 10:30 PM.</p>
  </div>

  {/* Dress Code */}
  <div className="border-t border-gray-300 py-6">
    <h3 className="text-xl font-bold">Dress Code</h3>
  </div>
  <div className="border-t border-gray-300 py-6">
    <p className="text-gray-600">
      Comfortable clothing and light jacket.
    </p>
  </div>

  {/* Price Included */}
  <div className="border-t border-gray-300 py-6">
    <h3 className="text-xl font-bold">Price Included</h3>
  </div>
  <div className="border-t border-gray-300 py-6">
    <ul className="flex flex-col gap-3 text-gray-600">
      <li>✓ 5 Star Accommodation</li>
      <li>✓ Air fases</li>
      <li>✓ 3 Nights Hotel Accommodation</li>
      <li>✓ All transportation in destination location</li>
    </ul>
  </div>

  {/* Price Not Included */}
  <div className="border-t border-gray-300 py-6">
    <h3 className="text-xl font-bold">Price Not Included</h3>
  </div>
  <div className="border-t border-gray-300 py-6">
    <ul className="flex flex-col gap-3 text-gray-600">
      <li>✕ Guide Service Fee</li>
      <li>✕ Any Private Expenses</li>
      <li>✕ Room Service Fees</li>
    </ul>
  </div>

</div>

<ImageSlider/>
</section>


</div>
 

</section>

    )
}