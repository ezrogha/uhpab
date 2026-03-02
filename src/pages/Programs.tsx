import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

const ProgramTable = ({ programs }: { programs: typeof certificatePrograms }) => (
  <div className="rounded-lg border border-border overflow-hidden">
    <Table>
      <TableHeader>
        <TableRow className="bg-primary/5">
          <TableHead className="font-heading font-bold text-foreground">Program</TableHead>
          <TableHead className="font-heading font-bold text-foreground">Code</TableHead>
          <TableHead className="font-heading font-bold text-foreground">Duration</TableHead>
          <TableHead className="font-heading font-bold text-foreground text-center">Semesters</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {programs.map((p) => (
          <TableRow key={p.code + p.name}>
            <TableCell className="font-medium">{p.name}</TableCell>
            <TableCell className="text-primary font-semibold">{p.code}</TableCell>
            <TableCell>{p.period}</TableCell>
            <TableCell className="text-center">{p.semesters}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);

const Programs = () => {
  return (
    <PageLayout title="Programs & Fees" subtitle="Assessed health professions programs and fee structures">
      <section className="py-16 bg-background">
        <div className="container max-w-5xl">
          <Tabs defaultValue="certificate" className="w-full">
            <TabsList className="mb-8 w-full sm:w-auto">
              <TabsTrigger value="certificate">Certificate Programs</TabsTrigger>
              <TabsTrigger value="diploma">Diploma Programs</TabsTrigger>
              <TabsTrigger value="fees">Assessment Fees</TabsTrigger>
            </TabsList>

            <TabsContent value="certificate">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <ProgramTable programs={certificatePrograms} />
              </motion.div>
            </TabsContent>

            <TabsContent value="diploma">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <ProgramTable programs={diplomaPrograms} />
              </motion.div>
            </TabsContent>

            <TabsContent value="fees">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <div>
                  <h3 className="text-xl font-heading font-bold text-heading mb-4">Assessment Fees</h3>
                  <div className="rounded-lg border border-border overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-primary/5">
                          <TableHead className="font-heading font-bold text-foreground">Category</TableHead>
                          <TableHead className="font-heading font-bold text-foreground">Fee</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {assessmentFees.map((f) => (
                          <TableRow key={f.category}>
                            <TableCell>{f.category}</TableCell>
                            <TableCell className="font-semibold text-primary">{f.fee}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-heading font-bold text-heading mb-4">Other Fees</h3>
                  <div className="rounded-lg border border-border overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-accent/5">
                          <TableHead className="font-heading font-bold text-foreground">Description</TableHead>
                          <TableHead className="font-heading font-bold text-foreground">Fee</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {otherFees.map((f) => (
                          <TableRow key={f.description}>
                            <TableCell>{f.description}</TableCell>
                            <TableCell className="font-semibold text-accent">{f.fee}</TableCell>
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
