import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Sparkles,
  Video,
} from "lucide-react";
import { Card } from "@/components/ui/card";

type AudienceFilter = "all" | "ol" | "al" | "careers";

const filters: { id: AudienceFilter; label: string }[] = [
  { id: "all", label: "All Tools & Resources" },
  { id: "ol", label: "🎒 Grade 9–11 (O/L)" },
  { id: "al", label: "🎓 A/L & University" },
  { id: "careers", label: "🚀 Careers & Skills" },
];

const tools = [
  {
    id: 1,
    title: "Degree Pathway Explorer",
    badge: "For A/L & Pre-University",
    description:
      "Comprehensive degree selection database matching your A/L stream, subject combination, and qualifications to real Sri Lankan university programs.",
    highlights: [
      "100+ State & approved Private university degree programs",
      "Stream & subject basket eligibility guidelines simplified",
      "Direct link between high school streams and university faculties",
    ],
    icon: <Compass className="w-6 h-6" />,
    btnName: "Search Degree Database",
    actionURL: `${import.meta.env.BASE_URL}#/career-compass-web`,
    image: "service_bg/database1_service_bg.png",
    color: "from-purple-600 to-indigo-700",
    hoverBorder: "hover:border-purple-400",
    audiences: ["al"] as AudienceFilter[],
  },
  {
    id: 2,
    title: "Career Compass Book",
    badge: "Essential for Grades 9, 10, 11 & A/L",
    description:
      "The official, definitive career handbook covering school subject streams, higher educational pathways, and vocational qualifications across Sri Lanka.",
    highlights: [
      "In-depth guide for choosing the right A/L stream after O/Ls",
      "Directory of state universities, NVQ diplomas, and institutes",
      "100% Free downloadable PDF and digital web reader",
    ],
    icon: <BookOpen className="w-6 h-6" />,
    btnName: "Read Compass Book",
    actionURL: `${import.meta.env.BASE_URL}#/career-compass-book`,
    image: "service_bg/book_service_bg.png",
    color: "from-indigo-600 to-purple-700",
    hoverBorder: "hover:border-indigo-400",
    audiences: ["ol"] as AudienceFilter[],
  },
  {
    id: 3,
    title: "Career Explorer",
    badge: "For School Leavers & Careers",
    description:
      "Explore 200+ modern job roles, skills in demand, and local/global career routes across Technology, Engineering, Business, and Science.",
    highlights: [
      "Breakdown of job roles by industry sub-field and specialization",
      "Skills roadmap: What modern companies and startups require",
      "Local industry outlook vs foreign employment opportunities",
    ],
    icon: <Briefcase className="w-6 h-6" />,
    btnName: "Explore Career Roles",
    actionURL: `${import.meta.env.BASE_URL}#/career-explorer`,
    image: "service_bg/career_service_bg.png",
    color: "from-purple-700 to-pink-600",
    hoverBorder: "hover:border-pink-400",
    audiences: ["careers"] as AudienceFilter[],
  },
  {
    id: 4,
    title: "Session Recordings & Video Hub",
    badge: "For All Students & Parents",
    description:
      "A categorized collection of recorded seminars, expert speeches, and student guidance workshops conducted by the Sri Lanka Inspire team.",
    highlights: [
      "Physical seminar sessions delivered at state universities",
      "Insights from university graduates, engineers, and mentors",
      "Accessible online anytime on YouTube with categorized topics",
    ],
    icon: <Video className="w-6 h-6" />,
    btnName: "Watch Past Recordings",
    actionURL: "#/session-recordings",
    image: "service_bg/recording_service_bg.png",
    color: "from-violet-600 to-indigo-800",
    hoverBorder: "hover:border-violet-400",
    audiences: ["ol", "al", "careers"] as AudienceFilter[],
  },
];

export const ServicesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [activeFilter, setActiveFilter] = useState<AudienceFilter>("all");

  const visibleTools =
    activeFilter === "all"
      ? tools
      : tools.filter((tool) => tool.audiences.includes(activeFilter));

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container px-4 mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-3 text-xs font-semibold text-purple-700 border border-purple-200 rounded-full bg-purple-100/70">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Guidance Tools</span>
          </div>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Our Core <span className="text-purple-600">Guidance Tools</span>
          </h2>
          <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
            Free, student-tested platforms to help you choose the right school
            stream, pick your ideal university degree, and launch your dream
            career.
          </p>
        </motion.div>

        {/* Audience filters */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-14">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 ${
                activeFilter === filter.id
                  ? "bg-purple-600 text-white shadow-md shadow-purple-600/30 scale-105"
                  : "bg-purple-50 text-purple-700 hover:bg-purple-100 hover:text-purple-900 border border-purple-100"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Tool cards */}
        <motion.div layout className="grid max-w-6xl grid-cols-1 gap-8 mx-auto md:grid-cols-2">
          <AnimatePresence>
            {visibleTools.map((tool, index) => (
              <motion.div
                key={tool.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className={`h-full flex flex-col overflow-hidden bg-white border border-gray-200/90 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 group ${tool.hoverBorder}`}
                >
                  <div className="relative overflow-hidden h-56 bg-purple-950">
                    <img
                      src={tool.image}
                      alt={tool.title}
                      loading="lazy"
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110 opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 text-xs font-semibold text-white border rounded-full shadow bg-black/60 backdrop-blur-md border-white/20">
                        {tool.badge}
                      </span>
                    </div>
                    <div className="absolute flex items-center gap-3 bottom-4 left-4">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-br ${tool.color} text-white shadow-lg`}
                      >
                        {tool.icon}
                      </div>
                      <h3 className="text-xl font-bold text-white sm:text-2xl drop-shadow-md">
                        {tool.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between flex-1 p-6 sm:p-7">
                    <div className="mb-6 space-y-4">
                      <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                        {tool.description}
                      </p>
                      <div className="pt-2 border-t border-gray-100">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600 block mb-2">
                          What You Get:
                        </span>
                        <ul className="space-y-2">
                          {tool.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-gray-700 sm:text-sm"
                            >
                              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 mt-auto border-t border-gray-100">
                      <a
                        href={tool.actionURL}
                        className={`inline-flex items-center justify-center w-full px-4 py-3 text-sm sm:text-base font-semibold text-white bg-gradient-to-r ${tool.color} hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 rounded-xl group/btn`}
                      >
                        {tool.btnName}
                        <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
