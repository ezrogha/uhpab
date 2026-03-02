import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CertificationSection = () => {
  return (
    <section className="py-16 bg-muted">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl font-heading font-bold text-heading mb-2">Certification Documents</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mt-4 mb-8" />
          <p className="text-muted-foreground leading-relaxed mb-6">
            The procedure for submission of UHPAB Academic Documents is as follows: Bank certification fees on
            UHPAB account. Each copy certified is Uganda shillings ten thousand only (Ugx. 10,000/).
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
          >
            Read More <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CertificationSection;
