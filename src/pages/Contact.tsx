import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Building2 } from "lucide-react";

const Contact = () => {
  return (
    <PageLayout title="Contact Us" subtitle="Get in touch with UHPAB">
      <section className="py-16 bg-background">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Head Office */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-xl border border-border bg-card p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                  <Building2 className="h-5 w-5" />
                </div>
                <h2 className="font-heading font-bold text-foreground text-xl">Head Office</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-1 font-semibold">For Nurses and Midwives</p>
              <ul className="space-y-4 mt-4">
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                  <span className="text-muted-foreground text-sm">Plot 157 Ssebowa Road, Kiwatule, Nakawa division, Kampala – Uganda</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                  <div className="space-y-1">
                    <a href="mailto:info@uhpab.go.ug" className="block text-sm text-muted-foreground hover:text-primary transition-colors">info@uhpab.go.ug</a>
                    <a href="mailto:uhpab2025@gmail.com" className="block text-sm text-muted-foreground hover:text-primary transition-colors">uhpab2025@gmail.com</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                  <a href="tel:+256393000638" className="text-sm text-muted-foreground hover:text-primary transition-colors">256-(0)393000638</a>
                </li>
              </ul>
              <p className="text-xs text-muted-foreground mt-4">P.O. Box 236 Ntinda, Kampala (Uganda)</p>
            </motion.div>

            {/* Branch Office */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-xl border border-border bg-card p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="rounded-lg bg-accent/10 p-2.5 text-accent">
                  <Building2 className="h-5 w-5" />
                </div>
                <h2 className="font-heading font-bold text-foreground text-xl">Branch Office</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-1 font-semibold">For Allied Health Professionals</p>
              <ul className="space-y-4 mt-4">
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                  <span className="text-muted-foreground text-sm">Plot 920, Kisosonkole Road, Kyambogo, Nakawa division, Kampala – Uganda</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
