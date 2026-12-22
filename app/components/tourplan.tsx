
const tourPlan = [
  {
    day: "1",
    title: "Day 1: Departure",
    description:
      "I should be incapable of drawing a single stroke at the present moment; and yet I feel that I never was a greater artist than now. When, while the lovely valley teems with vapour around me, and the meridian sun strikes the upper surface of the impenetrable foliage of my trees, and but a few stray gleams steal into the inner sanctuary, I throw myself down among the tall grass by the trickling stream; and, as I lie close to the earth, a thousand unknown plants are noticed by me: when I hear the buzz of the little world among the stalks, and grow familiar with the countless."
  },
  {
    day: "2",
    title: "Day 2: Adventure Beggins",
    description:
      "I should be incapable of drawing a single stroke at the present moment; and yet I feel that I never was a greater artist than now. When, while the lovely valley teems with vapour around me, and the meridian sun strikes the upper surface of the impenetrable foliage of my trees, and but a few stray gleams steal into the inner sanctuary, I throw myself down among the tall grass by the trickling stream; and, as I lie close to the earth, a thousand unknown plants are noticed by me: when I hear the buzz of the little world among the stalks, and grow familiar with the countless."
  },
  {
    day: "3",
    title: "Day 3 - 7: Historical Tour",
    description:
      "I should be incapable of drawing a single stroke at the present moment; and yet I feel that I never was a greater artist than now. When, while the lovely valley teems with vapour around me, and the meridian sun strikes the upper surface of the impenetrable foliage of my trees, and but a few stray gleams steal into the inner sanctuary, I throw myself down among the tall grass by the trickling stream; and, as I lie close to the earth, a thousand unknown plants are noticed by me: when I hear the buzz of the little world among the stalks, and grow familiar with the countless."
  },
  {
    day: "4",
    title: "Day 8 - 11: City Tour",
    description:
      "I should be incapable of drawing a single stroke at the present moment; and yet I feel that I never was a greater artist than now. When, while the lovely valley teems with vapour around me, and the meridian sun strikes the upper surface of the impenetrable foliage of my trees, and but a few stray gleams steal into the inner sanctuary, I throw myself down among the tall grass by the trickling stream; and, as I lie close to the earth, a thousand unknown plants are noticed by me: when I hear the buzz of the little world among the stalks, and grow familiar with the countless."
  },
  {
    day: "5",
    title: "Day 12: Return",
    description:
      "I should be incapable of drawing a single stroke at the present moment; and yet I feel that I never was a greater artist than now. When, while the lovely valley teems with vapour around me, and the meridian sun strikes the upper surface of the impenetrable foliage of my trees, and but a few stray gleams steal into the inner sanctuary, I throw myself down among the tall grass by the trickling stream; and, as I lie close to the earth, a thousand unknown plants are noticed by me: when I hear the buzz of the little world among the stalks, and grow familiar with the countless."
  },
];

export default function TourPlan() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 mt-8 rounded-lg border border-gray-200 p-6">

      <h2 className="mb-10 text-3xl font-bold">
        Tour Plan
      </h2>

      <div className="relative flex flex-col gap-10">

        {tourPlan.map((item, index) => (
          <div key={item.day} className="relative flex gap-6">

            {/* Number and Timeline */}
            <div className="relative flex flex-col items-center">
              <div className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#c5a15d] text-xl font-bold text-white">
                {item.day}
              </div>

              {index !== tourPlan.length - 1 && (
                <div className="absolute top-12 h-full w-0.5 bg-[#c5a15d]" />
              )}
            </div>

            {/* Day Details */}
            <div className="pb-6">
              <h3 className="mb-3 text-xl font-bold">
                {item.title}
              </h3>

              <p className="leading-8 text-gray-600">
                {item.description}
              </p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}
