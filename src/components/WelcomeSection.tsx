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
            The TVET Act 2025, and the Gazette of Statutory Instrument No. 25 of 2025 established the 
            Uganda Health Professions Assessment Board (UHPAB), which is responsible for the Assessment 
            and Certification of health professionals under Technical and Vocational Education and Training. 
            The ACT was assented to in February 2025, by H.E. the President of Uganda, Gen. Yoweri Kaguta 
            Museveni.
          </p>
          <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
            This implies that all Trainees undertaking Allied Health, Nursing and Midwifery programs at 
            Diploma and Certificate level in Uganda shall be assessed by UHPAB.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WelcomeSection;
