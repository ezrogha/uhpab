import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { FileText, Download } from "lucide-react";

const forms = [
  { name: "HTIN Application Form", description: "Application form for Health Training Institution Number", href: "https://uhpab.go.ug/wp-content/uploads/2025/10/HTIN-APPLICATION-FORM.pdf" },
  { name: "Semester Assessment Form", description: "Form for semester-based assessment registration", href: "https://uhpab.go.ug/wp-content/uploads/2025/10/SEMESTER-ASSESSMENT-FORM.pdf" },
];

const Forms = () => (
  <PageLayout title="Forms" subtitle="Download official UHPAB forms and documents">
    <section className="py-16 md:py-20 bg-background">
      <div className="container max-w-3xl space-y-6">
        {forms.map((form, i) => (
          <motion.div
            key={form.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * (i + 1) }}
            className="flex items-center gap-5 rounded-2xl bg-card border border-border p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
          >
            <div className="flex-shrink-0 inline-flex rounded-xl bg-primary/10 p-4 text-primary">
              <FileText className="h-7 w-7" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-heading font-bold text-foreground mb-1">{form.name}</h3>
              <p className="text-sm text-muted-foreground">{form.description}</p>
            </div>
            <a
              href={form.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <Download className="h-4 w-4" />
              PDF
            </a>
          </motion.div>
        ))}
        <p className="text-center text-sm text-muted-foreground pt-4">
          More forms will be added as they become available.
        </p>
      </div>
    </section>
  </PageLayout>
);

export default Forms;
