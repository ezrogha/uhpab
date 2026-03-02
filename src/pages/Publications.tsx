import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { BookOpen, FileText, Newspaper } from "lucide-react";

const categories = [
  { icon: FileText, title: "Reports & Documents", desc: "Official reports, annual reviews, and policy documents." },
  { icon: Newspaper, title: "Newsletters", desc: "Periodic updates and news from the Board." },
  { icon: BookOpen, title: "Research & Guidelines", desc: "Published research, standards, and professional guidelines." },
];

const Publications = () => (
  <PageLayout title="Publications" subtitle="Official documents, reports, and research publications">
    <section className="py-16 md:py-20 bg-background">
      <div className="container max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Access UHPAB's official publications and documents. New publications will be added as they are released.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-3 gap-6">
          {categories.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (i + 1) }}
              className="group rounded-2xl bg-card border border-border p-8 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 text-center"
            >
              <div className="inline-flex rounded-xl bg-primary/10 p-4 text-primary mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="font-heading font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
              <p className="text-xs text-muted-foreground/60 mt-4 italic">Coming soon</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Publications;
