import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { FileText, Search } from "lucide-react";

const Results = () => (
  <PageLayout title="Results" subtitle="Access examination results and certifications">
    <section className="py-16 md:py-20 bg-background">
      <div className="container max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex rounded-2xl bg-primary/10 p-5 text-primary mb-6">
            <Search className="h-10 w-10" />
          </div>
          <h2 className="text-2xl font-heading font-bold text-heading mb-4">Examination Results</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
            Examination results will be published here after each assessment period. A results verification portal is being developed to allow candidates to check their results online.
          </p>
          <div className="rounded-2xl bg-muted border border-border p-10">
            <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground font-medium">Results portal coming soon.</p>
            <p className="text-sm text-muted-foreground/70 mt-1">Results will be accessible once published by the Board.</p>
          </div>
        </motion.div>
      </div>
    </section>
  </PageLayout>
);

export default Results;
