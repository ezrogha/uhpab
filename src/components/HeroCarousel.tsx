import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1773132607/uhpab/WhatsApp_Image_2026-03-06_at_14.44.21_cssgxk.jpg",
    caption: "The First Lady and Minister of Education and Sports, Hon. Janet K. Museveni has officially released the UHPAB December 2025 Assessment Results at State House-Nakasero",
    headline: "Official Release of Results",
    subtitle: "The First Lady and Minister of Education and Sports officially releases the UHPAB December 2025 Assessment Results",
  },
  {
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1773132048/uhpab/PHOTO-2026-03-06-13-51-00_ypdh8k.jpg",
    caption: "From the left: Commissioner HET, Chairperson TVET Council, Executive secretary UHPAB, Board Chairperson UHPAB, The First Lady and Minister of Education and Sports, Hon. Janet K. Museveni, The State Minister for Primary Education, Hon. Joyce Moriku Kaducu, The Minister of State for sports, Hon. Peter Ogwang and members of UHPAB Board officiating the release December 2025 Assessment Results at State House-Nakasero",
    headline: "December 2025 Assessment Results",
    subtitle: "Official release at State House-Nakasero, officiated by The First Lady and Minister of Education and Sports",
  },
  {
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466246/uhpab/DSC_5916_ndai1v.jpg",
    caption: "TVET Trainees During UHPAB Assessments",
    headline: "Shaping Uganda's Health Workforce",
    subtitle: "Competency-based assessment & certification for health professionals",
  },
  {
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466212/uhpab/UHPAB_STAFF_AT_THE_EXHIBITION_STALL_wnntqn.jpg",
    caption: "UHPAB Staff at the Exhibition Stall",
    headline: "Excellence in Assessment",
    subtitle: "Transparent, credible and quality-assured assessments nationwide",
  },
  {
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466207/uhpab/CANDIDATE_CARRYING_OUT_NURSING_PROCEDURE_DURING_PRACTICAL_EXAMINATIONS_eesybv.jpg",
    caption: "Candidate Carrying Out Nursing Procedure During Practical Assessments",
    headline: "Practical Skills, Real Impact",
    subtitle: "Ensuring competency through hands-on practical assessments",
  },
  {
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466202/uhpab/HON._MINISTER_OF_STATE_FOR_PRIMARY_EDUCATION_AFTER_INSPECTION_OF_UHPAB_JUNE_2025_EXAMINATIONS_AT_NSAMBYA_SCHOOL_OF_NURSING_AND_MIDWIFERY_lhmhvy.jpg",
    caption: "Hon. Minister Inspects UHPAB Assessments at Nsambya School of Nursing",
    headline: "Government-Backed Standards",
    subtitle: "Established under the TVET Act, 2025 for a stronger health system",
  },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-[420px] sm:h-[500px] md:h-[600px] lg:h-[650px] overflow-hidden bg-secondary">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <motion.img
            src={slides[current].image}
            alt={slides[current].caption}
            className="h-full w-full object-cover"
            animate={{ scale: [1, 1.06] }}
            transition={{ duration: 6, ease: "linear" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/50 to-secondary/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Hero Text Overlay */}
      <div className="absolute inset-0 flex items-center">
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${current}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl"
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "4rem" }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="h-1 bg-accent mb-6 rounded-full"
              />
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight drop-shadow-lg">
                {slides[current].headline}
              </h1>
              <p className="mt-4 text-base sm:text-lg md:text-xl text-primary-foreground/85 leading-relaxed max-w-lg drop-shadow">
                {slides[current].subtitle}
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <a
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg shadow-lg hover:shadow-xl hover:brightness-110 transition-all duration-300"
                >
                  Learn More <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/assessments"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-foreground/15 text-primary-foreground font-semibold rounded-lg backdrop-blur-sm border border-primary-foreground/20 hover:bg-primary-foreground/25 transition-all duration-300"
                >
                  View Assessments
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-secondary/40 p-3 text-primary-foreground backdrop-blur-md transition hover:bg-secondary/70 border border-primary-foreground/10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-secondary/40 p-3 text-primary-foreground backdrop-blur-md transition hover:bg-secondary/70 border border-primary-foreground/10"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Progress Bar Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="relative h-2.5 rounded-full overflow-hidden transition-all bg-primary-foreground/30"
            style={{ width: i === current ? 40 : 10 }}
            aria-label={`Go to slide ${i + 1}`}
          >
            {i === current && (
              <motion.div
                className="absolute inset-0 bg-accent rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 6, ease: "linear" }}
                style={{ transformOrigin: "left" }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
