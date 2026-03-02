import { motion } from "framer-motion";
import { FileCheck, ShieldCheck, Building2, UserPlus, BookOpen, ClipboardList, FileText, Megaphone, ArrowRight } from "lucide-react";

const services = [
  {
    icon: FileCheck,
    label: "Document Certification",
    description: "Certify your academic documents with official UHPAB recognition",
    href: "/guidelines#certification",
  },
  {
    icon: ShieldCheck,
    label: "Document Verification",
    description: "Verify the authenticity of health professional certificates",
    href: "/guidelines#verification",
  },
  {
    icon: Building2,
    label: "Centre Validation",
    description: "Assessment centre accreditation and quality assurance",
  },
  {
    icon: UserPlus,
    label: "Student Registration",
    description: "Register for upcoming UHPAB professional examinations",
  },
];

const quickLinks = [
  {
    icon: ClipboardList,
    label: "Examination Time Tables",
    description: "View schedules for upcoming examinations",
    href: "/timetables",
  },
  {
    icon: FileText,
    label: "Registration Form",
    description: "Download and fill examination registration forms",
    href: "/registration",
  },
  {
    icon: BookOpen,
    label: "Publications",
    description: "Access UHPAB official publications and reports",
    href: "/publications",
  },
  {
    icon: Megaphone,
    label: "Opportunities",
    description: "Explore career and training opportunities",
    href: "/opportunities",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const QuickLinksSection = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="container">
        {/* E-Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-heading font-bold text-heading mb-2">E-Services</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Access our digital services for certification, verification, and registration</p>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mt-4" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {services.map((service) => (
            <motion.a
              key={service.label}
              href={service.href || "#"}
              variants={item}
              className="group rounded-xl bg-card overflow-hidden shadow-sm border border-border transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 p-6"
            >
              <div className="inline-flex rounded-lg bg-primary/10 p-3 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="font-heading font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors">{service.label}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                Access Service <ArrowRight className="h-3 w-3" />
              </span>
            </motion.a>
          ))}
        </motion.div>

        {/* Forms & Documents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-heading font-bold text-heading mb-2">Forms & Documents</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Download forms, view timetables, and access official publications</p>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mt-4" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {quickLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              variants={item}
              className="group rounded-xl bg-secondary overflow-hidden shadow-sm border border-border transition-all duration-300 hover:shadow-lg hover:border-accent/40 hover:-translate-y-1 p-6"
            >
              <div className="rounded-md bg-accent/90 p-3 text-accent-foreground w-fit mb-4 group-hover:bg-accent transition-colors shadow">
                <link.icon className="h-6 w-6" />
              </div>
              <h3 className="font-heading font-bold text-secondary-foreground mb-1.5">{link.label}</h3>
              <p className="text-sm text-secondary-foreground/70 leading-relaxed">{link.description}</p>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default QuickLinksSection;
