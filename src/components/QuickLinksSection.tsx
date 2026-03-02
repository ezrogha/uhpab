import { motion } from "framer-motion";
import { FileCheck, ShieldCheck, Building2, UserPlus, BookOpen, ClipboardList, FileText, Megaphone, ArrowRight } from "lucide-react";

const services = [
  {
    icon: FileCheck,
    label: "Document Certification",
    description: "Certify your academic documents with official UHPAB recognition",
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466246/uhpab/DSC_5916_ndai1v.jpg",
  },
  {
    icon: ShieldCheck,
    label: "Document Verification",
    description: "Verify the authenticity of health professional certificates",
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466207/uhpab/CANDIDATE_CARRYING_OUT_NURSING_PROCEDURE_DURING_PRACTICAL_EXAMINATIONS_eesybv.jpg",
  },
  {
    icon: Building2,
    label: "Centre Validation",
    description: "Assessment centre accreditation and quality assurance",
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466202/uhpab/HON._MINISTER_OF_STATE_FOR_PRIMARY_EDUCATION_AFTER_INSPECTION_OF_UHPAB_JUNE_2025_EXAMINATIONS_AT_NSAMBYA_SCHOOL_OF_NURSING_AND_MIDWIFERY_lhmhvy.jpg",
  },
  {
    icon: UserPlus,
    label: "Student Registration",
    description: "Register for upcoming UHPAB professional examinations",
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466212/uhpab/UHPAB_STAFF_AT_THE_EXHIBITION_STALL_wnntqn.jpg",
  },
];

const quickLinks = [
  {
    icon: ClipboardList,
    label: "Examination Time Tables",
    description: "View schedules for upcoming examinations",
    href: "/timetables",
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466202/uhpab/HON._MINISTER_OF_STATE_FOR_PRIMARY_EDUCATION_AFTER_INSPECTION_OF_UHPAB_JUNE_2025_EXAMINATIONS_AT_NSAMBYA_SCHOOL_OF_NURSING_AND_MIDWIFERY_lhmhvy.jpg",
  },
  {
    icon: FileText,
    label: "Registration Form",
    description: "Download and fill examination registration forms",
    href: "/registration",
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466246/uhpab/DSC_5916_ndai1v.jpg",
  },
  {
    icon: BookOpen,
    label: "Publications",
    description: "Access UHPAB official publications and reports",
    href: "/publications",
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466207/uhpab/CANDIDATE_CARRYING_OUT_NURSING_PROCEDURE_DURING_PRACTICAL_EXAMINATIONS_eesybv.jpg",
  },
  {
    icon: Megaphone,
    label: "Opportunities",
    description: "Explore career and training opportunities",
    href: "/opportunities",
    image: "https://res.cloudinary.com/dtk0zusjw/image/upload/f_webp/v1772466212/uhpab/UHPAB_STAFF_AT_THE_EXHIBITION_STALL_wnntqn.jpg",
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
              <div className="relative h-40 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                <div className="absolute bottom-3 left-3 inline-flex rounded-lg bg-primary/90 p-2.5 text-primary-foreground shadow-md">
                  <service.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="p-5">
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
              className="group relative rounded-xl overflow-hidden shadow-sm border border-border transition-all duration-300 hover:shadow-lg hover:border-accent/40 hover:-translate-y-1 h-52"
            >
              <img
                src={link.image}
                alt={link.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/70 to-secondary/20" />
              <div className="relative h-full flex flex-col justify-end p-5 text-white">
                <div className="rounded-md bg-accent/90 p-2 text-accent-foreground w-fit mb-3 shadow">
                  <link.icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading font-bold text-lg">{link.label}</h3>
                <p className="text-sm text-white/75 leading-snug mt-1">{link.description}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default QuickLinksSection;
