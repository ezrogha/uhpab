import { motion } from "framer-motion";
import { FileCheck, ShieldCheck, Building2, UserPlus, BookOpen, ClipboardList, FileText, Megaphone, ArrowRight } from "lucide-react";

import imgCertification from "@/assets/service-certification.jpg";
import imgVerification from "@/assets/service-verification.jpg";
import imgCentre from "@/assets/service-centre.jpg";
import imgRegistration from "@/assets/service-registration.jpg";
import imgTimetable from "@/assets/link-timetable.jpg";
import imgForms from "@/assets/link-forms.jpg";
import imgPublications from "@/assets/link-publications.jpg";
import imgOpportunities from "@/assets/link-opportunities.jpg";

const services = [
  {
    icon: FileCheck,
    label: "Document Certification",
    description: "Certify your academic documents with official UHPAB recognition",
    image: imgCertification,
  },
  {
    icon: ShieldCheck,
    label: "Document Verification",
    description: "Verify the authenticity of health professional certificates",
    image: imgVerification,
  },
  {
    icon: Building2,
    label: "Centre Validation",
    description: "Assessment centre accreditation and quality assurance",
    image: imgCentre,
  },
  {
    icon: UserPlus,
    label: "Student Registration",
    description: "Register for upcoming UHPAB professional examinations",
    image: imgRegistration,
  },
];

const quickLinks = [
  {
    icon: ClipboardList,
    label: "Examination Time Tables",
    description: "View schedules for upcoming examinations",
    href: "/timetables",
    image: imgTimetable,
  },
  {
    icon: FileText,
    label: "Registration Form",
    description: "Download and fill examination registration forms",
    href: "/registration",
    image: imgForms,
  },
  {
    icon: BookOpen,
    label: "Publications",
    description: "Access UHPAB official publications and reports",
    href: "/publications",
    image: imgPublications,
  },
  {
    icon: Megaphone,
    label: "Opportunities",
    description: "Explore career and training opportunities",
    href: "/opportunities",
    image: imgOpportunities,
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
              href="#"
              variants={item}
              className="group rounded-xl bg-card overflow-hidden shadow-sm border border-border transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.label}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <div className="inline-flex rounded-lg bg-primary/10 p-2.5 text-primary mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors">{service.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  Access Service <ArrowRight className="h-3 w-3" />
                </span>
              </div>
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
              className="group rounded-xl bg-card overflow-hidden shadow-sm border border-border transition-all duration-300 hover:shadow-lg hover:border-accent/40 hover:-translate-y-1"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={link.image}
                  alt={link.label}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <div className="rounded-md bg-accent/90 p-2.5 text-accent-foreground w-fit mb-3 group-hover:bg-accent transition-colors shadow">
                  <link.icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-1.5">{link.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{link.description}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default QuickLinksSection;
