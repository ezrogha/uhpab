import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight, Clock } from "lucide-react";

const events = [
  {
    title: "March 2026 Examinations",
    date: "March 15-30, 2026",
    location: "Assessment Centres Nationwide",
    status: "Upcoming",
  },
  {
    title: "Staff Development Workshop",
    date: "April 5, 2026",
    location: "UHPAB Head Office, Kampala",
    status: "Planned",
  },
  {
    title: "Trainers Induction Programme",
    date: "April 20-24, 2026",
    location: "Various Locations",
    status: "Planned",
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
  {
    src: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466202/uhpab/HON._MINISTER_OF_STATE_FOR_PRIMARY_EDUCATION_AFTER_INSPECTION_OF_UHPAB_JUNE_2025_EXAMINATIONS_AT_NSAMBYA_SCHOOL_OF_NURSING_AND_MIDWIFERY_lhmhvy.jpg",
    alt: "Hon. Minister Inspects Examinations",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const EventsGallerySection = () => {
  return (
    <section className="py-20 bg-muted relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="container relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Upcoming Events */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                Schedule
              </span>
              <h2 className="text-3xl font-heading font-bold text-heading">Upcoming Events</h2>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {events.map((event, i) => (
                <motion.div
                  key={event.title}
                  variants={item}
                  className="group rounded-xl bg-card border border-border p-5 transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-0.5 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary rounded-r group-hover:w-1.5 transition-all duration-300" />
                  <div className="pl-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-heading font-bold text-foreground">{event.title}</h3>
                      <span className="text-[10px] px-2 py-0.5 bg-accent/10 text-accent font-bold rounded-full uppercase">
                        {event.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-primary" /> {event.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-destructive" /> {event.location}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Gallery */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                Photos
              </span>
              <h2 className="text-3xl font-heading font-bold text-heading">Gallery</h2>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-3"
            >
              {galleryImages.map((img, i) => (
                <motion.div
                  key={img.alt}
                  variants={item}
                  className={`group relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2 h-52" : "h-40"}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-primary-foreground text-xs font-semibold leading-tight">{img.alt}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsGallerySection;
