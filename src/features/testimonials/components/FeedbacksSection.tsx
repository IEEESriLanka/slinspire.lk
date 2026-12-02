import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Pause,
  Play,
  Quote,
  School,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FeedbackItem } from "../types";

const AUTO_PLAY_MS = 5000;

export const FeedbacksSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [feedbackData, setFeedbackData] = useState<FeedbackItem[]>([]);

  // get JSON data
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/StudentFeedbackData.json`)
      .then((res) => res.json())
      .then((data: FeedbackItem[]) => {
        setFeedbackData(data);
      })
      .catch((err) => console.error("Error loading Feedback data", err));
  }, []);

  // Auto-rotation effect
  useEffect(() => {
    if (!autoRotate || feedbackData.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % feedbackData.length);
    }, AUTO_PLAY_MS);

    return () => clearInterval(interval);
  }, [autoRotate, feedbackData.length, currentIndex]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % feedbackData.length);
    setAutoRotate(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + feedbackData.length) % feedbackData.length
    );
    setAutoRotate(false);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
    setAutoRotate(false);
  };

  const current = feedbackData[currentIndex];

  return (
    <section
      id="FeedbackData"
      className="py-24 overflow-hidden bg-white border-t border-purple-100"
    >
      <div className="container max-w-6xl px-4 mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 35 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-3 text-xs font-semibold text-purple-700 border border-purple-200 rounded-full shadow-sm bg-purple-100/70">
            <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
            <span>Real Student Experiences</span>
          </div>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Voices of Sri Lankan <span className="text-purple-600">Students</span>
          </h2>
          <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
            Real feedback from school students who attended physical Career
            Compass seminars conducted across Sri Lankan state universities.
          </p>
        </motion.div>

        {/* Main Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto mb-10">
          {current && (
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.45 }}
                className="relative overflow-hidden border border-purple-100 shadow-xl p-7 sm:p-12 bg-gradient-to-br from-purple-50/80 via-white to-indigo-50/80 rounded-3xl"
              >
                {/* Decorative quote */}
                <div className="absolute pointer-events-none -bottom-6 -right-6">
                  <Quote className="w-36 h-36 text-purple-100/70" />
                </div>

                <div className="relative z-10 space-y-6">
                  {/* Top row: tags + date */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-purple-100">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 text-xs font-semibold text-white bg-purple-600 rounded-full shadow-sm">
                        Grade {current.grade} Student
                      </span>
                      <span className="px-3 py-1 text-xs font-semibold text-purple-800 bg-purple-100 border border-purple-200 rounded-full">
                        {current.program}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <Calendar className="w-3.5 h-3.5 text-purple-500" />
                      <span>{current.date}</span>
                    </div>
                  </div>

                  {/* Comment */}
                  <div className="relative py-2">
                    <p className="text-base italic leading-relaxed text-gray-800 sm:text-lg md:text-xl">
                      "{current.comment}"
                    </p>
                  </div>

                  {/* Session info */}
                  <div className="flex flex-col justify-between gap-3 pt-4 border-t border-purple-100 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-gray-900 sm:text-base">
                        {current.name}
                      </h4>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-purple-700">
                        <School className="w-4 h-4 text-purple-600 shrink-0" />
                        <span className="line-clamp-1">{current.school}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-full shadow-sm shrink-0">
                      <MapPin className="w-3.5 h-3.5 text-purple-600" />
                      <span>{current.province}</span>
                    </div>
                  </div>
                </div>

                {/* Auto-play progress bar */}
                {autoRotate && (
                  <motion.div
                    key={`progress-${currentIndex}`}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: AUTO_PLAY_MS / 1000, ease: "linear" }}
                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-purple-600 to-indigo-600"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          )}

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            aria-label="Previous story"
            className="absolute z-20 text-gray-700 transition-all -translate-y-1/2 bg-white border border-purple-200 rounded-full shadow-lg -left-4 sm:-left-6 top-1/2 w-11 h-11 hover:bg-purple-50 hover:text-purple-700 hover:scale-105"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            aria-label="Next story"
            className="absolute z-20 text-gray-700 transition-all -translate-y-1/2 bg-white border border-purple-200 rounded-full shadow-lg -right-4 sm:-right-6 top-1/2 w-11 h-11 hover:bg-purple-50 hover:text-purple-700 hover:scale-105"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Pagination Dots + Auto-play toggle */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            {feedbackData.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goToTestimonial(index)}
                aria-label={`Go to student story ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-purple-600 w-8"
                    : "bg-purple-200 hover:bg-purple-300 w-2.5"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setAutoRotate(!autoRotate)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 transition-colors"
          >
            {autoRotate ? (
              <Pause className="w-3 h-3" />
            ) : (
              <Play className="w-3 h-3" />
            )}
            <span>{autoRotate ? "Pause Auto-play" : "Resume Auto-play"}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
