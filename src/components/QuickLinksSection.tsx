import { motion } from "framer-motion";
import { FileCheck, ShieldCheck, Building2, UserPlus, BookOpen, ClipboardList, FileText, Megaphone } from "lucide-react";

const services = [
  { icon: FileCheck, label: "Document Certification", description: "Certify your academic documents" },
  { icon: ShieldCheck, label: "Document Verification", description: "Verify the authenticity of certificates" },
  { icon: Building2, label: "Centre Validation", description: "Assessment centre accreditation" },
  { icon: UserPlus, label: "Student Registration", description: "Register for examinations" },
];

const quickLinks = [
  { icon: ClipboardList, label: "Examination Time Tables", href: "/timetables" },
  { icon: FileText, label: "Registration Form", href: "/registration" },
  { icon: BookOpen, label: "Publications", href: "/publications" },
  { icon: Megaphone, label: "Opportunities", href: "/opportunities" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const QuickLinksSection = () => {
  return (
    <section className="py-16 bg-muted">
      <div className="container">
        {/* E-Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-heading font-bold text-heading mb-2">E-Services</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {services.map((service) => (
            <motion.a
              key={service.label}
              href="#"
              variants={item}
              className="group rounded-lg bg-card p-6 shadow-sm border border-border transition-all hover:shadow-md hover:border-primary/30 hover:-translate-y-1"
            >
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="font-heading font-bold text-foreground mb-1">{service.label}</h3>
              <p className="text-sm text-muted-foreground">{service.description}</p>
            </motion.a>
          ))}
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-heading font-bold text-heading mb-2">Forms & Documents</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {quickLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              variants={item}
              className="flex items-center gap-3 rounded-lg bg-card p-4 shadow-sm border border-border transition-all hover:shadow-md hover:border-accent/40"
            >
              <div className="rounded-md bg-accent/10 p-2 text-accent">
                <link.icon className="h-5 w-5" />
              </div>
              <span className="font-semibold text-foreground">{link.label}</span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default QuickLinksSection;
