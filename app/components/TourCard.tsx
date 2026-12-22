

   export function TourList() {
  return (
    <main className="w-full">

      {/* Tour Banner */}
      <section className="relative h-[500px] w-full">
        <img
          src="/images/about-us.png"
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
          <div className="mb-8 flex items-center justify-between">
            <p>Showing Tours</p>

            <select className="rounded border border-gray-300 px-4 py-2">
              <option>Sort by</option>
              <option>Release Date</option>
              <option>Duration</option>
              <option>Title</option>
              <option>Price</option>
              <option>Rating</option>
              <option>Popularity</option>
            </select>
          </div>

          {/* Tour cards will go here */}

        </div>

        {/* Right side */}
        <aside>
          <h2 className="mb-6 text-2xl font-bold">Find Your Tour</h2>

          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Search for a tour..."
              className="rounded border border-gray-300 px-4 py-3"
            />

            <input
              type="text"
              placeholder="Destination"
              className="rounded border border-gray-300 px-4 py-3"
            />

            <input
              type="date"
              className="rounded border border-gray-300 px-4 py-3"
            />

            <button className="rounded bg-[#c5a15d] px-4 py-3 text-white">
              FIND NOW
            </button>
          </form>
        </aside>

      </section>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

  {/* Tour 1 */}
  <div className="overflow-hidden rounded-lg bg-white shadow-md">
    <img
      src="/images/image1.png"
      alt="Tour destination"
      className="h-56 w-full object-cover"
    />
    <div className="p-5">
      <h3 className="text-xl font-bold">Explore Beautiful Destinations</h3>
      <p className="mt-2 text-gray-600">
        Discover amazing places and enjoy unforgettable travel experiences.
      </p>
      <div className="mt-4 flex justify-between text-sm text-gray-500">
        <span>5 Days</span>
        <span>Group: 10</span>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <span className="text-xl font-bold text-[#c5a15d]">$450</span>
        <button className="rounded bg-[#c5a15d] px-4 py-2 text-white">
          BOOK NOW
        </button>
      </div>
    </div>
  </div>

  {/* Tour 2 */}
  <div className="overflow-hidden rounded-lg bg-white shadow-md">
    <img
      src="/images/image2.png"
      alt="Tour destination"
      className="h-56 w-full object-cover"
    />
    <div className="p-5">
      <h3 className="text-xl font-bold">Adventure Around the World</h3>
      <p className="mt-2 text-gray-600">
        Experience exciting adventures and explore beautiful landscapes.
      </p>
      <div className="mt-4 flex justify-between text-sm text-gray-500">
        <span>7 Days</span>
        <span>Group: 12</span>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <span className="text-xl font-bold text-[#c5a15d]">$650</span>
        <button className="rounded bg-[#c5a15d] px-4 py-2 text-white">
          BOOK NOW
        </button>
      </div>
    </div>
  </div>

  {/* Tour 3 */}
  <div className="overflow-hidden rounded-lg bg-white shadow-md">
    <img
      src="/images/image3.png"
      alt="Tour destination"
      className="h-56 w-full object-cover"
    />
    <div className="p-5">
      <h3 className="text-xl font-bold">Discover New Experiences</h3>
      <p className="mt-2 text-gray-600">
        Enjoy a memorable journey with carefully planned travel experiences.
      </p>
      <div className="mt-4 flex justify-between text-sm text-gray-500">
        <span>4 Days</span>
        <span>Group: 8</span>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <span className="text-xl font-bold text-[#c5a15d]">$350</span>
        <button className="rounded bg-[#c5a15d] px-4 py-2 text-white">
          BOOK NOW
        </button>
      </div>
    </div>
  </div>

</div>
    </main>
  );
}
