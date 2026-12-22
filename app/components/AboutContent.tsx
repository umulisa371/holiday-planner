
export default function AboutContent() {
  return (
    <section className="grid w-full grid-cols-1 items-center gap-10 px-6 py-20 md:grid-cols-2 md:px-10 bg-white">

      {/* Left side - Text */}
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
          src="/images/image3.png"
          alt="Travel destination"
          className="h-full w-full rounded-lg object-cover"
        />
      </div>

    </section>
  );
}
