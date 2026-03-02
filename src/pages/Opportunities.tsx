import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Handshake } from "lucide-react";

const items = [
  { icon: Briefcase, title: "Career Openings", desc: "Employment and consultancy opportunities at UHPAB." },
  { icon: GraduationCap, title: "Training & Workshops", desc: "Professional development programs and capacity-building workshops." },
  { icon: Handshake, title: "Partnerships", desc: "Collaboration opportunities with institutions and stakeholders." },
];

const Opportunities = () => (
  <PageLayout title="Opportunities" subtitle="Career openings, training, and partnership opportunities">
    <section className="py-16 md:py-20 bg-background">
      <div className="container max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Stay updated on the latest opportunities from UHPAB. New listings will be posted here as they become available.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-3 gap-6">
          {items.map((item, i) => (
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
              <p className="text-xs text-muted-foreground/60 mt-4 italic">No current listings</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Opportunities;
