import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";

const announcements = [
  "📋 March 2026 Semester Assessment Timetable now available - Download from the Timetables page",
  "📝 HTIN Application Forms are open for submission - Visit the Forms page",
  "📢 Circular No.5: Updates and Guidelines from UHPAB - Check Circulars",
  "🏥 Assessment Centre accreditation applications now being accepted",
];

const AnnouncementTicker = () => {
  const duplicated = [...announcements, ...announcements];

  return (
    <div className="bg-secondary overflow-hidden relative">
      <div className="container flex items-center">
        <div className="flex items-center gap-2 bg-accent px-4 py-2.5 shrink-0 z-10">
          <Megaphone className="h-4 w-4 text-accent-foreground" />
          <span className="text-xs font-bold text-accent-foreground uppercase tracking-wide">Latest</span>
        </div>
        <div className="overflow-hidden flex-1 py-2.5">
          <motion.div
            className="flex gap-16 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: { repeat: Infinity, repeatType: "loop", duration: 30, ease: "linear" },
            }}
          >
            {duplicated.map((text, i) => (
              <span key={i} className="text-sm text-secondary-foreground/90 inline-block">
                {text}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementTicker;
