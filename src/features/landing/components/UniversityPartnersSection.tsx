import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { School } from "lucide-react";

const universities = [
  { name: "University of Moratuwa", short: "UoM", logo: "images/uni/logos/9.png" },
  { name: "University of Peradeniya", short: "UoP", logo: "images/uni/logos/10.png" },
  { name: "University of Ruhuna", short: "UoR", logo: "images/uni/logos/11.png" },
  { name: "University of Sri Jayewardenepura", short: "USJ", logo: "images/uni/logos/12.png" },
  { name: "University of Kelaniya", short: "UoK", logo: "images/uni/logos/8.png" },
  { name: "University of Jaffna", short: "UoJ", logo: "images/uni/logos/7.png" },
  { name: "Rajarata University of Sri Lanka", short: "RUSL", logo: "images/uni/logos/2.png" },
  { name: "Wayamba University of Sri Lanka", short: "WUSL", logo: "images/uni/logos/16.png" },
  { name: "Sabaragamuwa University", short: "SUSL", logo: "images/uni/logos/3.png" },
  { name: "Uva Wellassa University", short: "UWU", logo: "images/uni/logos/15.png" },
  { name: "South Eastern University", short: "SEUSL", logo: "images/uni/logos/4.png" },
  { name: "University of Vavuniya, Sri Lanka", short: "UoV", logo: "images/uni/logos/14.png" },
];

export const UniversityPartnersSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="overflow-hidden bg-white py-14 border-y border-purple-100/70">
      <div className="container px-4 mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-3 text-xs font-semibold text-purple-700 border rounded-full shadow-sm bg-purple-100/80 border-purple-200/80">
            <School className="w-3.5 h-3.5 text-purple-600" />
            <span>State University Network</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl md:text-3xl">
            Conducted at &amp; Partnered with Sri Lanka's Leading State
            Universities
          </h2>
          <p className="max-w-2xl mx-auto mt-2 text-sm text-gray-600 sm:text-base">
            Inspire seminars take school students directly into university
            lecture halls and engineering faculties across all 9 provinces.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 sm:gap-4">
          {universities.map((uni, index) => (
            <motion.div
              key={uni.short}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center justify-center p-4 text-center transition-all border shadow-sm cursor-default rounded-xl bg-purple-50/40 hover:bg-purple-100/60 border-purple-100/80 hover:border-purple-300 group hover:shadow-md"
            >
              <div className="relative flex items-center justify-center w-12 h-12 mb-2 sm:w-14 sm:h-14">
                <img
                  src={uni.logo}
                  alt={uni.name}
                  loading="lazy"
                  className="object-contain max-w-full max-h-full transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <span
                className="text-xs font-semibold text-gray-800 transition-colors line-clamp-1 group-hover:text-purple-700"
                title={uni.name}
              >
                {uni.name}
              </span>
              <span className="text-[10px] font-bold text-purple-600 uppercase tracking-wider mt-0.5">
                {uni.short}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
