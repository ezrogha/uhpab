import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Target, Eye, Compass, Heart, ShieldCheck, Users, Lightbulb, Smile, BookOpen, Award, CheckCircle2 } from "lucide-react";

const coreValues = [
  { icon: ShieldCheck, title: "Integrity", description: "UHPAB upholds her integrity and requires all staff to conduct themselves in a manner beyond reproach through strict adherence to the Professional Code of Conduct and Ethical Standards." },
  { icon: BookOpen, title: "Professionalism", description: "Staff act competently, reliably, ethically, and respectfully while delivering UHPAB mandate." },
  { icon: Heart, title: "Confidentiality", description: "Staff uphold a high degree of secrecy in assessment matters while protecting sensitive information from unauthorized disclosure." },
  { icon: Eye, title: "Accountability & Transparency", description: "UHPAB positively welcomes public scrutiny in all her actions; open to internal and external scrutiny with a culture of honesty and dialogue." },
  { icon: Users, title: "Teamwork", description: "UHPAB values organizing work around teams rather than individual experts, increasing efficiency and effectiveness due to the synergy effect." },
  { icon: Lightbulb, title: "Innovativeness", description: "UHPAB upholds the value of change and continuous improvements through creating a work culture that stimulates idea generation and experimentation." },
  { icon: Smile, title: "Client Satisfaction", description: "The Board determines to provide value-adding services and care to both external and internal stakeholders to earn their trust." },
];

const strategicObjectives = [
  "To strengthen the assessment and certification of health professionals within the Technical and Vocational Education and Training framework.",
  "Review, develop and update competency-based curricula for health workforce training aligned with current and emerging health sector and labour market needs.",
  "To strengthen governance and institutional capacity of UHPAB to effectively deliver its mandate.",
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const About = () => {
  return (
    <PageLayout title="About Us" subtitle="Learn about our mandate, vision, and the values that guide us">

      {/* Legal Establishment */}
      <section className="py-16 md:py-20 bg-background relative overflow-hidden">
        {/* Decorative blob */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container max-w-5xl relative">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">Legal Establishment</h2>
            </div>
            <div className="w-16 h-1 bg-accent rounded-full mb-6" />
            <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                Uganda Health Professions Assessment Board (UHPAB) was established by section 77 (2) (b) of the
                Technical and Vocational Education and Training Act No. 3 of 2025 (TVET Act No. 3, 2025). The Act was
                assented to by His Excellency the President of the Republic of Uganda on the <strong className="text-foreground">27th January, 2025</strong>.
                It commenced on <strong className="text-foreground">15th March, 2025</strong>.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mandate */}
      <section className="py-16 md:py-20 bg-muted relative overflow-hidden">
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container max-w-5xl relative">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Award className="h-5 w-5 text-accent" />
              </div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">Our Mandate</h2>
            </div>
            <div className="w-16 h-1 bg-accent rounded-full mb-6" />
            <div className="rounded-2xl bg-gradient-to-br from-primary/10 via-card to-accent/10 border-2 border-primary/20 p-8 md:p-10 shadow-lg text-center">
              <p className="text-lg md:text-xl text-foreground leading-relaxed font-heading italic">
                "To Assess and Certify Health Professionals under the Technical and Vocational Education and Training in Uganda."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision, Mission, Goal */}
      <section className="py-16 md:py-20 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 -translate-y-1/2 -right-32 w-96 h-96 bg-primary/3 rounded-full blur-3xl pointer-events-none" />
        <div className="container relative">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading mb-2">Our Direction</h2>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full mt-3" />
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {[
              { icon: Eye, label: "Vision", color: "primary", text: "A centre of excellence in health professions assessment, certification, and curriculum development for a competent, ethical, and globally competitive health workforce." },
              { icon: Target, label: "Mission", color: "accent", text: "To develop competence-based curricula, assess candidates and certify market-ready health professionals to respond to the health needs of the population." },
              { icon: Compass, label: "Goal", color: "primary", text: "To advance the health professions assessment, certification, and TVET curriculum development for a competent and ethical health workforce." },
            ].map((card) => (
              <motion.div
                key={card.label}
                variants={item}
                className="group rounded-2xl bg-card border border-border p-8 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 text-center"
              >
                <div className="inline-flex rounded-xl bg-primary/10 p-4 text-primary mb-5 group-hover:scale-110 transition-transform duration-300">
                  <card.icon className="h-7 w-7" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-xl mb-3">{card.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{card.text}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-8 max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <motion.div variants={item} className="rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/15 p-7 text-center hover:shadow-md transition-shadow">
              <h3 className="font-heading font-bold text-heading text-lg mb-2">Motto</h3>
              <p className="text-muted-foreground italic text-base">"For a Competent Health Workforce"</p>
            </motion.div>
            <motion.div variants={item} className="rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border-2 border-accent/15 p-7 text-center hover:shadow-md transition-shadow">
              <h3 className="font-heading font-bold text-heading text-lg mb-2">Philosophy</h3>
              <p className="text-muted-foreground italic text-base">"Health Professions that have scientific understanding and humanistic care."</p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mt-10 max-w-4xl mx-auto"
          >
            <div className="rounded-2xl bg-card border border-border p-8 shadow-sm">
              <h3 className="font-heading font-bold text-heading text-lg mb-3">Strategic Direction</h3>
              <p className="text-muted-foreground leading-relaxed">
                The Board's strategic direction for FY 2025/26 – 2029/30 focuses on consolidating the strengths of the Board, while taking into account the achievements of the merged Boards; addressing the challenges, identified weakness and likely risks, and leveraging the opportunities.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-20 bg-muted relative overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/3 rounded-full blur-3xl pointer-events-none" />
        <div className="container relative">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading mb-2">Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">The principles that define who we are and guide everything we do.</p>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full mt-4" />
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 max-w-6xl mx-auto"
          >
            {coreValues.map((val, i) => (
              <motion.div
                key={val.title}
                variants={item}
                className="group rounded-2xl bg-card border border-border p-6 shadow-sm hover:shadow-lg hover:border-primary/25 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="inline-flex rounded-xl bg-primary/10 p-3 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <val.icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">{val.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Strategic Objectives */}
      <section className="py-16 md:py-20 bg-background relative overflow-hidden">
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container max-w-4xl relative">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading mb-2">Strategic Objectives</h2>
            <p className="text-muted-foreground">FY 2025/26 – 2029/30</p>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full mt-4" />
          </motion.div>
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-4">
            {strategicObjectives.map((obj, i) => (
              <motion.div
                key={i}
                variants={item}
                className="group flex gap-5 items-start bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300"
              >
                <span className="shrink-0 inline-flex items-center justify-center h-10 w-10 rounded-xl bg-primary text-primary-foreground font-bold text-sm group-hover:scale-110 transition-transform">
                  {i + 1}
                </span>
                <p className="text-muted-foreground leading-relaxed pt-1.5">{obj}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default About;
