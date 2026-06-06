import { Topbar } from "@/components/layout/topbar";
import { Star, Clock, CheckCircle2, ChevronRight, Search, Filter } from "lucide-react";

const experts = [
  {
    name: "Dr. Priya Sharma",
    title: "Certified Nutritionist & Dietitian",
    specializations: ["Weight loss", "Sports nutrition", "PCOS", "Gut health"],
    rating: 4.9,
    reviews: 142,
    rate: 2499,
    experience: "8 years",
    avatar: "PS",
    gradient: "gradient-primary",
    glow: "shadow-glow-primary",
    available: true,
    nextSlot: "Today, 4:00 PM",
    bio: "Specialising in evidence-based nutrition for active lifestyles. Helped 500+ clients reach their goals through personalised meal plans.",
  },
  {
    name: "Arjun Mehta",
    title: "Strength & Conditioning Coach",
    specializations: ["Muscle gain", "Powerlifting", "Athletic performance", "Injury rehab"],
    rating: 4.8,
    reviews: 98,
    rate: 1999,
    experience: "6 years",
    avatar: "AM",
    gradient: "gradient-secondary",
    glow: "shadow-glow-secondary",
    available: true,
    nextSlot: "Tomorrow, 10:00 AM",
    bio: "Ex-national-level powerlifter turned coach. Builds custom strength programmes for all fitness levels.",
  },
  {
    name: "Sneha Kapoor",
    title: "Yoga & Mobility Specialist",
    specializations: ["Flexibility", "Mobility", "Stress relief", "Post-injury"],
    rating: 5.0,
    reviews: 67,
    rate: 1499,
    experience: "5 years",
    avatar: "SK",
    gradient: "gradient-green",
    glow: "shadow-glow-green",
    available: true,
    nextSlot: "Today, 6:30 PM",
    bio: "Blends yoga, functional movement, and breathwork to help clients move pain-free and feel incredible.",
  },
  {
    name: "Rahul Verma",
    title: "Fat Loss & Cardio Expert",
    specializations: ["Weight loss", "Cardio training", "HIIT", "Metabolic conditioning"],
    rating: 4.7,
    reviews: 213,
    rate: 2199,
    experience: "10 years",
    avatar: "RV",
    gradient: "gradient-cyan",
    glow: "",
    available: false,
    nextSlot: "Mon, 9:00 AM",
    bio: "Transformed 1,000+ clients with data-driven fat loss protocols. Author of 'The Metabolic Reset' programme.",
  },
  {
    name: "Ananya Bose",
    title: "Women's Fitness Specialist",
    specializations: ["Female physiology", "Postpartum", "Hormonal health", "Endurance"],
    rating: 4.9,
    reviews: 89,
    rate: 2299,
    experience: "7 years",
    avatar: "AB",
    gradient: "gradient-secondary",
    glow: "shadow-glow-secondary",
    available: true,
    nextSlot: "Today, 8:00 PM",
    bio: "Dedicated to helping women build strength and confidence at every life stage — from beginners to athletes.",
  },
  {
    name: "Dev Singh",
    title: "Sports Performance Coach",
    specializations: ["Speed & agility", "Sport-specific", "Plyometrics", "Recovery"],
    rating: 4.6,
    reviews: 54,
    rate: 1799,
    experience: "4 years",
    avatar: "DS",
    gradient: "gradient-primary",
    glow: "shadow-glow-primary",
    available: true,
    nextSlot: "Tomorrow, 7:00 AM",
    bio: "Trains athletes across cricket, football, and badminton. Specialises in explosive power and injury prevention.",
  },
];

const specializations = ["All", "Weight loss", "Muscle gain", "Nutrition", "Flexibility", "Performance", "Women's health"];

export default function ExpertsPage() {
  return (
    <div className="min-h-full">
      <Topbar title="Expert Marketplace" subtitle="Book 1-on-1 sessions with certified trainers & nutritionists" />

      <div className="p-6 max-w-6xl">
        {/* Hero banner */}
        <div className="gradient-primary rounded-3xl p-6 mb-6 shadow-glow-primary flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-white font-extrabold text-xl mb-1">Get a custom plan from a real expert</div>
            <div className="text-white/70 text-sm max-w-md">
              Our vetted trainers and nutritionists review your profile and build a programme tailored exactly to you — no templates.
            </div>
          </div>
          <div className="flex items-center gap-4 text-center shrink-0">
            {[["500+", "Sessions booked"], ["4.9★", "Avg. rating"], ["100%", "Verified experts"]].map(([val, label]) => (
              <div key={label} className="bg-white/15 rounded-2xl px-4 py-3">
                <div className="text-white font-extrabold text-lg">{val}</div>
                <div className="text-white/60 text-xs">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Search + filter */}
        <div className="flex flex-col md:flex-row gap-3 mb-5">
          <div className="flex-1 flex items-center gap-2 bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100">
            <Search className="w-4 h-4 text-gray-400 shrink-0" />
            <input
              placeholder="Search by name, specialisation…"
              className="flex-1 text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none"
            />
          </div>
          <button className="flex items-center gap-2 bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" /> Filter by price
          </button>
        </div>

        {/* Specialization chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 mb-6">
          {specializations.map((s, i) => (
            <button
              key={s}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                i === 0
                  ? "gradient-primary text-white shadow-glow-primary"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-[#667EEA] hover:text-[#667EEA]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Expert cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {experts.map((expert, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all group"
            >
              {/* Card header */}
              <div className="p-5 pb-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-14 h-14 rounded-2xl ${expert.gradient} flex items-center justify-center font-bold text-white text-lg ${expert.glow} shrink-0`}>
                    {expert.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-gray-900 text-base leading-tight">{expert.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5 leading-tight">{expert.title}</div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex items-center gap-0.5">
                        <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-bold text-gray-800">{expert.rating}</span>
                      </div>
                      <span className="text-xs text-gray-400">({expert.reviews} reviews)</span>
                      <span className="text-xs text-gray-400">· {expert.experience}</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed mb-3">{expert.bio}</p>

                {/* Specialization tags */}
                <div className="flex flex-wrap gap-1.5">
                  {expert.specializations.map((s) => (
                    <span key={s} className="text-xs font-medium px-2 py-0.5 rounded-full bg-[#667EEA]/8 text-[#667EEA]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card footer */}
              <div className="px-5 py-4 border-t border-gray-50 bg-gray-50/50 flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-gray-900">₹{expert.rate.toLocaleString()}</div>
                  <div className="text-xs text-gray-400">per session (60 min)</div>
                  <div className="flex items-center gap-1 mt-1">
                    {expert.available ? (
                      <>
                        <CheckCircle2 className="w-3 h-3 text-green-500" />
                        <span className="text-xs text-green-600 font-medium">{expert.nextSlot}</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-400">Next: {expert.nextSlot}</span>
                      </>
                    )}
                  </div>
                </div>
                <button className="flex items-center gap-1.5 gradient-primary text-white font-semibold text-sm px-4 py-2.5 rounded-full shadow-glow-primary hover:-translate-y-0.5 transition-all group-hover:scale-105">
                  Book <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Are you an expert CTA */}
        <div className="mt-8 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
          <div className="text-4xl">👋</div>
          <div className="flex-1">
            <div className="font-bold text-gray-900 text-base mb-0.5">Are you a fitness expert or nutritionist?</div>
            <div className="text-sm text-gray-500">Join our marketplace, set your own rates, and build your client base on Superfit.</div>
          </div>
          <button className="gradient-primary text-white font-semibold px-6 py-2.5 rounded-full text-sm shadow-glow-primary hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0">
            Apply to join
          </button>
        </div>
      </div>
    </div>
  );
}
