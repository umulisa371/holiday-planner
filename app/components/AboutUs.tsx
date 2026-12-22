
export default function AboutUs() {
  return (
    <section className="relative h-[500px] w-full">
      {/* Background image */}
      <img
        src="/images/image2.png"
        alt="Friends enjoying a trip together"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Heading */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <h1 className="text-5xl font-semibold text-white md:text-7xl">
          About Us
        </h1>
      </div>
            {/* Feature cards */}
      <div className="relative z-20 mx-auto -mt-16 grid max-w-6xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">

        {[
          "Private Transport",
          "Diverse Destinations",
          "Great Hotels",
          "Fast Booking",
        ].map((title) => (
          <div
            key={title}
            className="rounded-lg bg-white p-8 text-center shadow-lg"
          >
            <h2 className="text-xl font-semibold text-gray-800">
              {title}
            </h2>
          </div>
        ))}

      </div>
        <div>
        <p className="mb-3 font-semibold text-pink-500">
          About us
        </p>

        <h2 className="mb-6 text-3xl font-bold text-gray-900 md:text-4xl">
          Plan Your Trip with Us
        </h2>

        <p className="mb-6 leading-8 text-gray-600">
          Far far away, behind the word mountains, far from the countries
          Vokalia and Consonantia, there live the blind texts. Separated
          they live in Bookmarksgrove right at the coast of the Semantics,
          a large language ocean. A small river named Duden flows by their
          place and supplies it with the necessary regelialia. It is a
          paradisematic country she had a last view back on the skyline.
        </p>

        <p className="leading-8 text-gray-600">
          The Big Oxmox advised her not to do so, because there were
          thousands of bad Commas, wild Question Marks and devious
          Semikoli, but the Little Blind Text didn't listen. She packed
          her seven versalia she had a last view back on the skyline
          of her hometown.
        </p>
      </div>

      {/* Right side - Image */}
      <div className="h-[350px] w-full">
        <img
         src= "/images/image2.png"
          alt="Travel destination"
          className="h-full w-full rounded-lg object-cover"
        />
      </div>
    </section>
  );
}
