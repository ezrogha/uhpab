import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Clock, CalendarDays } from "lucide-react";

const Timetables = () => (
  <PageLayout title="Time Tables" subtitle="Examination schedules and important dates">
    <section className="py-16 md:py-20 bg-background">
      <div className="container max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex rounded-2xl bg-accent/10 p-5 text-accent mb-6">
            <CalendarDays className="h-10 w-10" />
          </div>
          <h2 className="text-2xl font-heading font-bold text-heading mb-4">Examination Timetables</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
            Examination timetables will be published here ahead of each examination period. Please check back regularly for updates on upcoming assessment schedules.
          </p>
          <div className="rounded-2xl bg-muted border border-border p-10">
            <Clock className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground font-medium">Timetables will be available soon.</p>
            <p className="text-sm text-muted-foreground/70 mt-1">Check back for the latest examination schedules.</p>
          </div>
        </motion.div>
      </div>
    </section>
  </PageLayout>
);

export default Timetables;
