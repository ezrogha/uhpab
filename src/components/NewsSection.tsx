import { motion } from "framer-motion";


const newsItems = [
  {
    category: "Circular",
    title: "Circular No.5: Updates and Guidelines from UHPAB",
    date: "March 1, 2026",
    excerpt: "Important updates and guidelines for all assessment centres and training providers.",
  },
  {
    category: "Announcement",
    title: "June 2025 Examination Results Released",
    date: "February 28, 2026",
    excerpt: "Results for the June 2025 semester examinations are now available for download.",
  },
  {
    category: "Update",
    title: "New Assessment Centres Accredited",
    date: "February 20, 2026",
    excerpt: "Five new training centres have been accredited as UHPAB assessment centres.",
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
          <h2 className="text-3xl font-heading font-bold text-primary mb-2">News Update</h2>
        </motion.div>

        <div className="max-w-3xl mx-auto divide-y divide-border">
          {newsItems.map((news, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="py-8 first:pt-0"
            >
              <span className="inline-block px-4 py-1 text-sm font-semibold text-primary-foreground bg-primary rounded mb-3">
                {news.category}
              </span>
              <h3 className="font-heading font-bold text-foreground text-xl leading-snug">
                {news.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{news.date}</p>
              <p className="mt-2 text-muted-foreground">{news.excerpt}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
