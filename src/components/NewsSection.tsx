import { motion } from "framer-motion";
import { ArrowRight, Calendar, Newspaper } from "lucide-react";

type NewsType = "Circular" | "Update" | "Announcement";

const typeColors: Record<NewsType, string> = {
  Circular: "bg-primary/10 text-primary border-primary/20",
  Update: "bg-accent/10 text-accent border-accent/20",
  Announcement: "bg-secondary/10 text-secondary border-secondary/20",
};

const newsItems: { title: string; date: string; type: NewsType; excerpt: string }[] = [
  {
    title: "Circular No.5: Updates and Guidelines from UHPAB",
    date: "15 Jan 2025",
    type: "Circular",
    excerpt: "Download the latest circular with updated guidelines for assessment centres and trainees.",
  },
  {
    title: "UHPAB December 2025 Semester Assessment Timetable",
    date: "3 Dec 2025",
    type: "Update",
    excerpt: "The adjusted timetable for December 2025 semester assessments is now available.",
  },
  {
    title: "UHPAB June 2025 Semester Assessment Timetable",
    date: "10 Jun 2025",
    type: "Announcement",
    excerpt: "View the complete timetable for June 2025 semester examinations.",
  },
];

const NewsSection = () => {
  return (
    <section className="py-16 md:py-20 bg-background relative overflow-hidden">
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary/3 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full mb-4">
            Stay Informed
          </span>
          <h2 className="text-3xl font-heading font-bold text-heading mb-2">Latest News & Updates</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsItems.map((news, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="group rounded-xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative"
            >
              {/* Top accent stripe */}
              <div className="h-1.5 bg-gradient-to-r from-primary via-primary/60 to-accent" />

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-full border ${typeColors[news.type]}`}>
                    <Newspaper className="h-3 w-3" />
                    {news.type}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" /> {news.date}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-foreground text-lg leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                  {news.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{news.excerpt}</p>
                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors group-hover:gap-2.5"
                >
                  Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
