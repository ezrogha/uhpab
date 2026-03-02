import { motion } from "framer-motion";

const WelcomeSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-heading mb-6">
            Welcome to UHPAB
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-8 rounded-full" />
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Uganda Health Professions Assessment Board (UHPAB) was established by section 77 (2) (b) of the
            Technical and Vocational Education and Training Act No. 3 of 2025. The Act was assented to by
            His Excellency the President of the Republic of Uganda on 27th January, 2025, and commenced on
            15th March, 2025.
          </p>
          <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
            UHPAB is mandated to assess and certify health professionals under TVET in Uganda — covering
            all trainees undertaking Allied Health, Nursing and Midwifery programs at Diploma and Certificate level.
          </p>
          <a href="/about" className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-primary hover:text-accent transition-colors">
            Learn more about us →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default WelcomeSection;
