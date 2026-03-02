import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { FileText, Download } from "lucide-react";

const circulars = [
  { name: "Circular 5: Updates and Guidelines from UHPAB", href: "https://uhpab.go.ug/wp-content/uploads/2025/11/Circular-No.5-Updates-and-Guidelines-from-UHPAB.pdf" },
  { name: "Circular 4: Assessment and Registration of Candidates", href: "https://uhpab.go.ug/wp-content/uploads/2025/10/CIRCULAR-4-ASSESSMENT-AND-REGISTRATION-OF-CANDIDATES.pdf" },
  { name: "Circular 3: UHPAB Bank Account Details", href: "https://uhpab.go.ug/wp-content/uploads/2025/07/CIRCULAR-3-FOR-BANK-ACCOUNT-DETAILS.pdf" },
  { name: "Circular 2: Preparation for Conduct of UHPAB June 2025 Semester Assessment", href: "https://uhpab.go.ug/wp-content/uploads/2025/07/CIRCULAR-2-FOR-REPARATION-FOR-CONDUCT-OF-UHPAB-JUNE-2025-SEMESTER-ASSESSMENT.pdf" },
  { name: "Circular 1: Guidelines for Registration of Candidate", href: "https://uhpab.go.ug/wp-content/uploads/2025/07/GUIDELINES-FOR-REGISTRATION-OF-CANDIDATE.pdf" },
];

const Circulars = () => (
  <PageLayout title="Circulars" subtitle="Official circulars and communications from the Board">
    <section className="py-16 md:py-20 bg-background">
      <div className="container max-w-4xl space-y-4">
        {circulars.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * (i + 1) }}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
          >
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-heading font-bold text-foreground text-sm">{item.name}</h3>
            </div>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Download</span>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  </PageLayout>
);

export default Circulars;
