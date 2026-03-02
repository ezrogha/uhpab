import { motion } from "framer-motion";
import officeBuilding from "@/assets/office-building.jpg";
import examRoom from "@/assets/exam-room.jpg";
import osrs from "@/assets/osrs.jpg";

const events = [
  {
    image: officeBuilding,
    caption: "New Office Building",
  },
  {
    image: examRoom,
    caption: "Students in the Examination Room",
  },
  {
    image: osrs,
    caption: "OSRS Registration Portal",
  },
];

const UpcomingEventsSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-heading font-bold text-heading mb-2">Upcoming Events</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="rounded-lg overflow-hidden shadow-md border border-border">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <p className="mt-3 text-center text-sm font-semibold text-foreground">{event.caption}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingEventsSection;
