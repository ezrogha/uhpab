import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { ClipboardList, Clock, FileText, BookOpen } from "lucide-react";

const Assessments = () => (
    <PageLayout title="Assessments" subtitle="Information about health professions assessments">
        <section className="py-16 md:py-20 bg-background">
            <div className="container max-w-4xl">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
                    <div className="inline-flex rounded-2xl bg-primary/10 p-5 text-primary mb-6">
                        <ClipboardList className="h-10 w-10" />
                    </div>
                    <h2 className="text-2xl font-heading font-bold text-heading mb-4">Assessments Information</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        This section will contain comprehensive information about UHPAB assessments including schedules, registration procedures, assessment guidelines, and important announcements.
                    </p>
                </motion.div>
                <div className="grid sm:grid-cols-3 gap-6">
                    {[
                        { icon: Clock, title: "Time Tables", desc: "View upcoming assessment schedules and dates.", href: "/timetables" },
                        { icon: BookOpen, title: "Examined Courses", desc: "Browse the list of examined diploma and certificate courses.", href: "/examined-courses" },
                        { icon: FileText, title: "Forms", desc: "Download official assessment forms and documents.", href: "/forms" },
                    ].map((item, i) => (
                        <motion.a
                            key={item.title}
                            href={item.href}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * (i + 1) }}
                            className="group rounded-2xl bg-card border border-border p-8 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 block"
                        >
                            <div className="inline-flex rounded-xl bg-primary/10 p-3 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                <item.icon className="h-6 w-6" />
                            </div>
                            <h3 className="font-heading font-bold text-foreground mb-2">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    </PageLayout>
);

export default Assessments;
