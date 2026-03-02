import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { GraduationCap, Building2, BookOpen, Award } from "lucide-react";

const stats = [
  { icon: GraduationCap, value: 15000, suffix: "+", label: "Trainees Assessed" },
  { icon: Building2, value: 120, suffix: "+", label: "Assessment Centres" },
  { icon: BookOpen, value: 40, suffix: "+", label: "Examined Courses" },
  { icon: Award, value: 10000, suffix: "+", label: "Certificates Issued" },
];

const AnimatedCounter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const WelcomeSection = () => {
  return (
    <section className="py-16 md:py-20 bg-background relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full mb-6"
          >
            About UHPAB
          </motion.span>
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

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="relative group text-center p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="text-2xl md:text-3xl font-heading font-bold text-heading">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WelcomeSection;
