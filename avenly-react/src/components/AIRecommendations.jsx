export default function AIRecommendations() {

  const recommendations = [
    {
      title: "Best Study Timing",
      insight:
        "Student shows highest focus levels during evening sessions around 6 PM.",
    },

    {
      title: "Session Duration",
      insight:
        "Shorter 20-minute learning sessions improve attention and reduce distractions.",
    },

    {
      title: "Engagement Pattern",
      insight:
        "Interactive visual lessons increase emotional engagement and participation.",
    },

    {
      title: "Focus Observation",
      insight:
        "Attention levels decrease after extended continuous study periods.",
    },
  ];

  return (
    <div className="mt-8">

      <h2 className="text-2xl font-bold text-[#2d1111] mb-5">
        AI Study Recommendations
      </h2>

      <div className="grid md:grid-cols-2 gap-5">

        {recommendations.map((item, index) => (

          <div
            key={index}
            className="bg-white rounded-[26px] p-6 border border-[#f3dede] shadow-sm"
          >

            <div className="w-14 h-14 rounded-2xl bg-[#ffe3e3] flex items-center justify-center mb-5">

              <span className="text-2xl">
                🧠
              </span>

            </div>

            <h3 className="text-lg font-bold text-[#d14d61] mb-3">
              {item.title}
            </h3>

            <p className="text-gray-600 leading-7 text-sm md:text-base">
              {item.insight}
            </p>

          </div>
        ))}
      </div>
    </div>
  );
}   