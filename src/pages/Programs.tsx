import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GraduationCap, BookOpen, Stethoscope, BadgeDollarSign, FileText, Clock, Hash, Search } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";

const certificatePrograms = [
  { name: "Certificate in Midwifery", code: "CM", period: "2.5 Years", semesters: 5 },
  { name: "Certificate in Nursing", code: "CN", period: "2.5 Years", semesters: 5 },
  { name: "Certificate in Mental Health Nursing", code: "CMHN", period: "2.5 Years", semesters: 5 },
  { name: "Certificate in Emergency Care", code: "CEC", period: "2 Years", semesters: 4 },
  { name: "Certificate in Environmental Health Sciences", code: "CEH", period: "2 Years", semesters: 4 },
  { name: "Certificate in Medical Laboratory Techniques", code: "CLT", period: "2 Years", semesters: 4 },
  { name: "Certificate in Medical Records and Health Informatics", code: "CMR", period: "2 Years", semesters: 4 },
  { name: "Certificate in Medical Theatre Techniques", code: "CTA", period: "2 Years", semesters: 4 },
  { name: "Certificate in Pharmacy", code: "CPH", period: "2 Years", semesters: 4 },
];

const diplomaPrograms = [
  { name: "Diploma in Mental Health Nursing", code: "DMHN", period: "3 Years", semesters: 6 },
  { name: "Diploma in Mental Health Nursing-Extension", code: "DMHNE", period: "1.5 Years", semesters: 3 },
  { name: "Diploma in Nursing", code: "DN", period: "3 Years", semesters: 6 },
  { name: "Diploma in Nursing-Extension", code: "DNE", period: "1.5 Years", semesters: 3 },
  { name: "Diploma in Midwifery", code: "DM", period: "3 Years", semesters: 6 },
  { name: "Diploma in Midwifery-Extension", code: "DME", period: "1.5 Years", semesters: 3 },
  { name: "Diploma in Paediatric and Child Health Nursing", code: "DPCHN", period: "1.5 Years", semesters: 3 },
  { name: "Diploma in Critical Care Nursing", code: "DCCN", period: "3 Years", semesters: 6 },
  { name: "Diploma in Public Health Nursing", code: "DPHN", period: "1 Year", semesters: 2 },
  { name: "Advanced Diploma in Palliative Care Nursing", code: "ADPCN", period: "1 Year", semesters: 2 },
  { name: "Diploma in Clinical Medicine and Community Health", code: "DCM", period: "3 Years", semesters: 6 },
  { name: "Diploma in Clinical Ophthalmology", code: "DCO", period: "3 Years", semesters: 6 },
  { name: "Diploma in Clinical Psychiatry", code: "DCP", period: "3 Years", semesters: 6 },
  { name: "Diploma in Dental Technology", code: "DDT", period: "3 Years", semesters: 6 },
  { name: "Diploma in Ear, Nose, Throat, Head & Neck Surgery", code: "ORD", period: "3 Years", semesters: 6 },
  { name: "Diploma in Environmental Health Sciences", code: "DEH", period: "2 Years", semesters: 4 },
  { name: "Diploma in Health Promotion and Education", code: "DHP", period: "3 Years", semesters: 6 },
  { name: "Diploma in Medical Entomology and Parasitology", code: "ENTO", period: "3 Years", semesters: 6 },
  { name: "Diploma in Medical Laboratory Technology", code: "MLT", period: "3 Years", semesters: 6 },
  { name: "Diploma in Medical Radiography", code: "DMR", period: "3 Years", semesters: 6 },
  { name: "Diploma in Emergency Care", code: "DEC", period: "3 Years", semesters: 6 },
  { name: "Diploma in Medical Records and Health Informatics", code: "MER", period: "3 Years", semesters: 6 },
  { name: "Diploma in Occupational Therapy", code: "DOT", period: "3 Years", semesters: 6 },
  { name: "Diploma in Orthopaedic Medicine", code: "OPM", period: "3 Years", semesters: 6 },
  { name: "Diploma in Orthopaedic Technology", code: "OTD", period: "3 Years", semesters: 6 },
  { name: "Diploma in Pharmacy", code: "PHA", period: "3 Years", semesters: 6 },
  { name: "Diploma in Physiotherapy", code: "DPT", period: "3 Years", semesters: 6 },
  { name: "Diploma in Public Health Dentistry", code: "PHD", period: "3 Years", semesters: 6 },
  { name: "Higher Diploma in Anaesthesia", code: "DAN", period: "2 Years", semesters: 4 },
  { name: "Higher Diploma in Audiology", code: "DEA", period: "2 Years", semesters: 4 },
  { name: "Higher Diploma in Clinical Ophthalmology", code: "HCO", period: "1 Year", semesters: 2 },
  { name: "Higher Diploma in Clinical Psychiatry (Mental Health)", code: "HDP", period: "2 Years", semesters: 4 },
  { name: "Higher Diploma in Ear, Nose, Throat, Head & Neck Surgery", code: "DOR", period: "2 Years", semesters: 4 },
  { name: "Higher Diploma in Health Leadership & Management", code: "DLM", period: "1 Year", semesters: 2 },
  { name: "Higher Diploma in Health Promotion and Education", code: "HPE", period: "1 Year", semesters: 2 },
];

const assessmentFees = [
  { category: "Nurses and Midwives – Certificate", fee: "UGX 200,000" },
  { category: "Nurses and Midwives – Diploma", fee: "UGX 230,000" },
  { category: "Allied Health – Certificate", fee: "UGX 200,000" },
  { category: "Allied Health – Diploma", fee: "UGX 200,000" },
  { category: "Retakes per paper", fee: "UGX 50,000" },
  { category: "Late Registration Surcharge", fee: "50%" },
  { category: "Research guideline (Diploma)", fee: "UGX 15,000" },
  { category: "Late submission of Research/Reports", fee: "UGX 100,000" },
];

const otherFees = [
  { description: "Certification (per copy)", fee: "UGX 10,000" },
  { description: "Verification (per copy)", fee: "UGX 10,000" },
  { description: "Replacement of lost academic document", fee: "UGX 50,000" },
  { description: "Replacement of lost Assessment Card", fee: "UGX 20,000" },
  { description: "Late Submission of Research/Reports", fee: "UGX 100,000" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stats = [
  { icon: GraduationCap, label: "Certificate Programs", value: certificatePrograms.length.toString() },
  { icon: BookOpen, label: "Diploma Programs", value: diplomaPrograms.length.toString() },
  { icon: Stethoscope, label: "Health Disciplines", value: "15+" },
  { icon: Clock, label: "Duration Range", value: "1–3 Yrs" },
];

const ProgramCard = ({ program, index }: { program: typeof certificatePrograms[0]; index: number }) => (
  <motion.div
    variants={item}
    className="group rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md hover:border-primary/25 hover:-translate-y-0.5 transition-all duration-300"
  >
    <div className="flex items-start justify-between gap-3">
      <div className="flex-1 min-w-0">
        <h3 className="font-heading font-bold text-foreground text-sm leading-tight group-hover:text-primary transition-colors">
          {program.name}
        </h3>
        <div className="flex flex-wrap items-center gap-2 mt-2.5">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs font-bold">
            <Hash className="h-3 w-3" />
            {program.code}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-muted text-muted-foreground text-xs">
            <Clock className="h-3 w-3" />
            {program.period}
          </span>
          <span className="text-xs text-muted-foreground">
            {program.semesters} semesters
          </span>
        </div>
      </div>
    </div>
  </motion.div>
);

const ProgramGrid = ({ programs, search }: { programs: typeof certificatePrograms; search: string }) => {
  const filtered = programs.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.code.toLowerCase().includes(search.toLowerCase())
  );

  if (filtered.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <Search className="h-8 w-8 mx-auto mb-3 opacity-40" />
        <p>No programs match your search.</p>
      </div>
    );
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      key={search}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {filtered.map((p, i) => (
        <ProgramCard key={p.code + p.name} program={p} index={i} />
      ))}
    </motion.div>
  );
};

const Programs = () => {
  const [search, setSearch] = useState("");

  return (
    <PageLayout title="Programs & Fees" subtitle="Assessed health professions programs and fee structures">

      {/* Stats Bar */}
      <section className="py-10 bg-muted border-b border-border">
        <div className="container max-w-6xl">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={item}
                className="flex items-center gap-3 bg-card rounded-xl border border-border p-4 shadow-sm"
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xl font-heading font-bold text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Programs Content */}
      <section className="py-16 md:py-20 bg-background relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container max-w-6xl relative">
          <Tabs defaultValue="certificate" className="w-full">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
              <TabsList className="w-full sm:w-auto">
                <TabsTrigger value="certificate" className="gap-1.5">
                  <GraduationCap className="h-4 w-4" />
                  Certificate
                </TabsTrigger>
                <TabsTrigger value="diploma" className="gap-1.5">
                  <BookOpen className="h-4 w-4" />
                  Diploma
                </TabsTrigger>
                <TabsTrigger value="fees" className="gap-1.5">
                  <BadgeDollarSign className="h-4 w-4" />
                  Fees
                </TabsTrigger>
              </TabsList>

              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search programs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <TabsContent value="certificate">
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-heading font-bold text-heading">Certificate Programs</h2>
                    <p className="text-sm text-muted-foreground">{certificatePrograms.length} programs available</p>
                  </div>
                </div>
                <ProgramGrid programs={certificatePrograms} search={search} />
              </motion.div>
            </TabsContent>

            <TabsContent value="diploma">
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h2 className="text-xl font-heading font-bold text-heading">Diploma & Higher Diploma Programs</h2>
                    <p className="text-sm text-muted-foreground">{diplomaPrograms.length} programs available</p>
                  </div>
                </div>
                <ProgramGrid programs={diplomaPrograms} search={search} />
              </motion.div>
            </TabsContent>

            <TabsContent value="fees">
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-10">
                {/* Assessment Fees */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <BadgeDollarSign className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-heading">Assessment Fees</h3>
                  </div>
                  <div className="rounded-2xl border border-border overflow-hidden shadow-sm">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-primary/5">
                          <TableHead className="font-heading font-bold text-foreground">Category</TableHead>
                          <TableHead className="font-heading font-bold text-foreground text-right">Fee</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {assessmentFees.map((f) => (
                          <TableRow key={f.category} className="hover:bg-muted/50 transition-colors">
                            <TableCell>{f.category}</TableCell>
                            <TableCell className="font-bold text-primary text-right">{f.fee}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>

                {/* Other Fees */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <FileText className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-heading">Other Fees</h3>
                  </div>
                  <div className="rounded-2xl border border-border overflow-hidden shadow-sm">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-accent/5">
                          <TableHead className="font-heading font-bold text-foreground">Description</TableHead>
                          <TableHead className="font-heading font-bold text-foreground text-right">Fee</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {otherFees.map((f) => (
                          <TableRow key={f.description} className="hover:bg-muted/50 transition-colors">
                            <TableCell>{f.description}</TableCell>
                            <TableCell className="font-bold text-accent text-right">{f.fee}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </PageLayout>
  );
};

export default Programs;
