import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";

const diplomaCourses = [
  { code: "DMHN", name: "Diploma in Mental Nursing" },
  { code: "DN", name: "Diploma in Nursing" },
  { code: "DM", name: "Diploma In Midwifery" },
  { code: "DCN", name: "Diploma in Comprehensive Nursing (For only those already in the system)" },
  { code: "DPCHN", name: "Diploma in Pead. & Child H.N" },
  { code: "DPHN", name: "Diploma in Public Health Nursing" },
  { code: "ADPCN", name: "Advanced Diploma in Palliative Care Nursing" },
];

const certificateCourses = [
  { code: "CM", name: "Certificate in Midwifery" },
  { code: "CCN", name: "Certificate in Comprehensive Nursing (For only those already in the system)" },
  { code: "CN", name: "Certificate in Nursing" },
  { code: "CMHN", name: "Certificate in Mental Nursing" },
];

const CourseList = ({ title, icon: Icon, courses, delay = 0 }: { title: string; icon: React.ElementType; courses: { code: string; name: string }[]; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="rounded-2xl bg-card border border-border p-8 shadow-sm"
  >
    <div className="flex items-center gap-3 mb-6">
      <div className="inline-flex rounded-xl bg-primary/10 p-3 text-primary">
        <Icon className="h-6 w-6" />
      </div>
      <h2 className="text-xl font-heading font-bold text-heading">{title}</h2>
    </div>
    <ol className="space-y-4">
      {courses.map((course, i) => (
        <motion.li
          key={course.code}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: delay + 0.05 * (i + 1) }}
          className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
        >
          <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center justify-center">
            {i + 1}
          </span>
          <p className="text-foreground">
            <span className="font-bold">{course.code}:</span> {course.name}
          </p>
        </motion.li>
      ))}
    </ol>
  </motion.div>
);

const ExaminedCourses = () => (
  <PageLayout title="Examined Courses" subtitle="Diploma and Certificate courses examined by UHPAB">
    <section className="py-16 md:py-20 bg-background">
      <div className="container max-w-4xl space-y-8">
        <CourseList title="Diploma Courses" icon={GraduationCap} courses={diplomaCourses} delay={0.1} />
        <CourseList title="Certificate Courses" icon={BookOpen} courses={certificateCourses} delay={0.3} />
      </div>
    </section>
  </PageLayout>
);

export default ExaminedCourses;
