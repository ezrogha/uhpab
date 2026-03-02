import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";

const events = [
  {
    title: "March 2026 Examinations",
    date: "March 15-30, 2026",
    location: "Assessment Centres Nationwide",
  },
  {
    title: "Staff Development Workshop",
    date: "April 5, 2026",
    location: "UHPAB Head Office, Kampala",
  },
  {
    title: "Trainers Induction Programme",
    date: "April 20-24, 2026",
    location: "Various Locations",
  },
];

const galleryImages = [
  {
    src: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466212/uhpab/UHPAB_STAFF_AT_THE_EXHIBITION_STALL_wnntqn.jpg",
    alt: "UHPAB Staff at the Exhibition Stall",
  },
  {
    src: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466246/uhpab/DSC_5916_ndai1v.jpg",
    alt: "TVET Trainees During UHPAB Examinations",
  },
  {
    src: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466207/uhpab/CANDIDATE_CARRYING_OUT_NURSING_PROCEDURE_DURING_PRACTICAL_EXAMINATIONS_eesybv.jpg",
    alt: "Candidate Carrying Out Nursing Procedure During Practical Examinations",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const EventsGallerySection = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Upcoming Events */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <Calendar className="h-7 w-7 text-primary" />
              <h2 className="text-3xl font-heading font-bold text-primary">Upcoming Events</h2>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {events.map((event) => (
                <motion.div
                  key={event.title}
                  variants={item}
                  className="rounded-xl bg-card border border-border p-5 transition-all duration-300 hover:shadow-md hover:border-primary/30"
                >
                  <h3 className="font-heading font-bold text-foreground mb-2">{event.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                    <span className="text-base">📅</span>
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-destructive" />
                    <span>{event.location}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.a
              href="/events"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-1 text-primary font-semibold mt-6 hover:underline"
            >
              View All Events <ArrowRight className="h-4 w-4" />
            </motion.a>
          </div>

          {/* Gallery */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-3xl font-heading font-bold text-primary">Gallery</h2>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {galleryImages.map((img, i) => (
                <motion.div
                  key={img.alt}
                  variants={item}
                  className={`group overflow-hidden rounded-xl ${i === 0 ? "col-span-2 h-56" : "h-44"}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </motion.div>
              ))}
            </motion.div>

            <motion.a
              href="/gallery"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-1 text-primary font-semibold mt-6 hover:underline"
            >
              View More Gallery <ArrowRight className="h-4 w-4" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsGallerySection;
