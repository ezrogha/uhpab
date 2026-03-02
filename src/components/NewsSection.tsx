import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const newsItems = [
  {
    title: "Circular No.5: Updates and Guidelines from UHPAB",
    date: "2025",
    excerpt: "Download the latest circular with updated guidelines for assessment centres and trainees.",
  },
  {
    title: "UHPAB December 2025 Semester Assessment Timetable",
    date: "2025",
    excerpt: "The adjusted timetable for December 2025 semester assessments is now available.",
  },
  {
    title: "UHPAB June 2025 Semester Assessment Timetable",
    date: "2025",
    excerpt: "View the complete timetable for June 2025 semester examinations.",
  },
];

const NewsSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-heading font-bold text-heading mb-2">Latest News & Updates</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsItems.map((news, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-lg border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="h-2 bg-primary" />
              <div className="p-6">
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">{news.date}</span>
                <h3 className="mt-2 font-heading font-bold text-foreground text-lg leading-snug line-clamp-2">
                  {news.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{news.excerpt}</p>
                <a
                  href="#"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-accent transition-colors"
                >
                  Read More <ArrowRight className="h-4 w-4" />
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
