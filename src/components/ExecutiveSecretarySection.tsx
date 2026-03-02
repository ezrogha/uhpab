import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const ES_IMAGE = "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772471208/uhpab/ES_PASSPORT_PHOTO_jkhkm5.jpg";

const ExecutiveSecretarySection = () => {
  return (
    <section className="py-16 md:py-20 bg-secondary/5 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-10">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider rounded-full mb-4"
            >
              Leadership
            </motion.span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-heading mb-2">
              Executive Secretary's Message
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          </div>

          <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full md:w-72 shrink-0"
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-br from-primary/30 to-accent/30 rounded-xl blur-sm group-hover:blur-md transition-all duration-300 opacity-60" />
                <div className="relative rounded-xl overflow-hidden shadow-lg border-2 border-primary/20">
                  <img
                    src={ES_IMAGE}
                    alt="Mrs. Helen M. Kataratambi – Executive Secretary, UHPAB"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
              <div className="mt-4 text-center">
                <p className="font-heading font-bold text-foreground text-lg">
                  Mrs. Helen M. Kataratambi
                </p>
                <p className="text-sm text-primary font-semibold">
                  Executive Secretary, UHPAB
                </p>
              </div>
            </motion.div>

            {/* Message */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex-1 relative"
            >
              {/* Quote icon */}
              <Quote className="h-10 w-10 text-primary/15 absolute -top-2 -left-2" />

              <div className="space-y-4 text-muted-foreground leading-relaxed pl-6 border-l-4 border-primary/20">
                <p className="text-lg italic text-foreground/80">
                  "A skilled and certified health workforce is critical to achieving Uganda's health and development goals."
                </p>
                <p>
                  Welcome to the official website of the Uganda Health Professions Assessment Board (UHPAB).
                </p>
                <p>
                  Established under the TVET Act, 2025 and operationalized by Statutory Instrument
                  No. 25 of 2025, UHPAB was created to provide a unified, credible, and competency-based
                  assessment and certification system for health professionals trained under the
                  Technical and Vocational Education and Training (TVET) framework.
                </p>
                <p>
                  Our mandate is anchored in the belief that a skilled and certified health workforce is
                  critical to achieving Uganda's health and development goals. Through transparent
                  assessments, stakeholder engagement, and continuous quality improvement, we
                  ensure that the health professionals entering practice are well-prepared, ethical, and
                  competent.
                </p>
                <p>
                  As Executive Secretary, I reaffirm our commitment to uphold the highest standards of
                  professionalism, integrity, and service delivery. We invite all stakeholders, institutions,
                  trainees, regulators, and partners, to join us in building a robust, responsive, and
                  future-ready health assessment system.
                </p>
                <p className="font-semibold text-foreground">Thank you for visiting UHPAB.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExecutiveSecretarySection;
