'use client'

export default function Garelly() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 mt-8 rounded-lg border border-gray-200 p-6">
      <h2 className="mb-6 text-2xl font-bold">Tour Gallery</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
        <img
          src="/images/image8.png"
          alt="Tour gallery image 8"
          className="h-72 w-full rounded-lg object-cover"
        />

        <img
          src="/images/image9.png"
          alt="Tour gallery image 9"
          className="h-72 w-full rounded-lg object-cover"
        />
</div>
<div>
        <img
          src="/images/image10.png"
          alt="Tour gallery image 10"
          className="h-72 w-full rounded-lg object-cover"
        />
        <img
          src="/images/image11.png"
          alt="Tour gallery image 11"
          className="h-72 w-full rounded-lg object-cover"
        />
</div>
<div>
  <img
          src="/images/image12.png"
          alt="Tour gallery image 12"
          className="h-72 w-full rounded-lg object-cover"
        />
        <img
          src="/images/image13.png"
          alt="Tour gallery image 13"
          className="h-72 w-full rounded-lg object-cover"
        />
</div>
      </div>
    </section>
  )
}