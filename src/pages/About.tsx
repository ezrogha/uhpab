import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Target, Eye, Compass, Heart, ShieldCheck, Users, Lightbulb, Smile, BookOpen } from "lucide-react";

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
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const About = () => {
  return (
    <PageLayout title="About Us" subtitle="Learn about our mandate, vision, and the values that guide us">
      {/* Legal Establishment */}
      <section className="py-16 bg-background">
        <div className="container max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading mb-6">Legal Establishment</h2>
            <p className="text-muted-foreground leading-relaxed">
              Uganda Health Professions Assessment Board (UHPAB) was established by section 77 (2) (b) of the
              Technical and Vocational Education and Training Act No. 3 of 2025 (TVET Act No. 3, 2025). The Act was
              assented to by His Excellency the President of the Republic of Uganda on the 27th January, 2025.
              It commenced on 15th March, 2025.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mandate */}
      <section className="py-16 bg-muted">
        <div className="container max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading mb-6">Our Mandate</h2>
            <div className="bg-card rounded-xl border border-border p-8 shadow-sm">
              <p className="text-lg text-foreground leading-relaxed italic">
                "To Assess and Certify Health Professionals under the Technical and Vocational Education and Training in Uganda."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision, Mission, Motto, Philosophy, Goal */}
      <section className="py-16 bg-background">
        <div className="container">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {[
              { icon: Eye, label: "Vision", text: "A centre of excellence in health professions assessment, certification, and curriculum development for a competent, ethical, and globally competitive health workforce." },
              { icon: Target, label: "Mission", text: "To develop competence-based curricula, assess candidates and certify market-ready health professionals to respond to the health needs of the population." },
              { icon: Compass, label: "Goal", text: "To advance the health professions assessment, certification, and TVET curriculum development for a competent and ethical health workforce." },
            ].map((card) => (
              <motion.div key={card.label} variants={item} className="rounded-xl bg-card border border-border p-8 shadow-sm text-center">
                <div className="inline-flex rounded-lg bg-primary/10 p-3 text-primary mb-4">
                  <card.icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-lg mb-3">{card.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{card.text}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="rounded-xl bg-primary/5 border border-primary/20 p-6 text-center">
              <h3 className="font-heading font-bold text-heading text-lg mb-2">Motto</h3>
              <p className="text-muted-foreground italic">"For a Competent Health Workforce"</p>
            </div>
            <div className="rounded-xl bg-accent/5 border border-accent/20 p-6 text-center">
              <h3 className="font-heading font-bold text-heading text-lg mb-2">Philosophy</h3>
              <p className="text-muted-foreground italic">"Health Professions that have scientific understanding and humanistic care."</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-muted">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading mb-2">Core Values</h2>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full mt-4" />
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 max-w-6xl mx-auto"
          >
            {coreValues.map((val) => (
              <motion.div key={val.title} variants={item} className="rounded-xl bg-card border border-border p-6 shadow-sm">
                <div className="inline-flex rounded-lg bg-primary/10 p-2.5 text-primary mb-3">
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
      <section className="py-16 bg-background">
        <div className="container max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading mb-2 text-center">Strategic Objectives</h2>
            <p className="text-muted-foreground text-center mb-8">FY 2025/26 – 2029/30</p>
            <div className="space-y-4">
              {strategicObjectives.map((obj, i) => (
                <div key={i} className="flex gap-4 items-start bg-card rounded-lg border border-border p-5 shadow-sm">
                  <span className="shrink-0 inline-flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold text-sm">
                    {i + 1}
                  </span>
                  <p className="text-muted-foreground leading-relaxed">{obj}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default About;
