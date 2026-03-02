import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { FileCheck, ShieldCheck, FileWarning, CheckCircle2, AlertTriangle, Info, ArrowRight } from "lucide-react";
import { useState } from "react";

const certificationSteps = [
  "Proof of payment for document certification services to UHPAB Stanbic Account.",
  "Each copy certified is Uganda Shillings ten thousand only (UGX 10,000) paid to UHPAB Stanbic Bank account.",
  "Clear photocopies of the academic document(s) equivalent to the number of certified copies requested.",
  "Applicant should be in possession of the original copies of academic documents issued by the Board.",
  "Each certification request should have a minimum of three (3) copies.",
  "Submit the original payment receipt, photocopies and original academic documents to UHPAB Secretariat.",
];

const verificationSteps = [
  "A verification request letter from a University, Employer or organization addressed to the Executive Secretary.",
  "In absence of institutions above, requests by Trainees should be hand written, addressed to the Executive Secretary.",
  "Proof of payment for verification services paid to UHPAB Stanbic Bank Account.",
  "Verification fees for each Trainee's results is Uganda shillings thirty thousand (UGX 30,000).",
  "Copies of academic documents must be attached to the request.",
  "Submit the original bank deposit slip, request letter and photocopies of academic documents to UHPAB.",
];

const replacementSteps = [
  "Copy of advert published by the Newspaper announcing the loss of original academic documents.",
  "Reference report from the respective Police Station quoting the reference number and details of the incident.",
  "A letter addressed to the Executive Secretary from the respective Training Institution.",
  "A hand written letter by the Trainee to the Executive Secretary requesting for a replacement.",
  "Proof of payment for document replacement services.",
  "Each document replaced is Uganda Shillings fifty thousand only (UGX 50,000) paid to UHPAB Stanbic account.",
  "Photocopies of lost academic documents where necessary.",
  "Submit the request and all attachments to UHPAB Secretariat in person.",
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const procedures = [
  {
    id: "certification",
    icon: FileCheck,
    title: "Certification of Academic Documents",
    subtitle: "Get your academic documents officially certified by UHPAB",
    steps: certificationSteps,
    color: "primary" as const,
    fee: "UGX 10,000 per copy",
    note: "Minimum of 3 copies per request",
  },
  {
    id: "verification",
    icon: ShieldCheck,
    title: "Verification of Academic Results",
    subtitle: "Have your academic results verified for employers or institutions",
    steps: verificationSteps,
    color: "accent" as const,
    fee: "UGX 30,000 per trainee",
    note: "Request letter required from institution/employer",
  },
  {
    id: "replacement",
    icon: FileWarning,
    title: "Replacement of Lost Academic Document",
    subtitle: "Replace academic documents that have been lost or damaged",
    steps: replacementSteps,
    color: "primary" as const,
    fee: "UGX 50,000 per document",
    note: "Must be submitted in person",
  },
];

const Guidelines = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  return (
    <PageLayout title="Guidelines & Procedures" subtitle="Step-by-step procedures for certification, verification, and document replacement">

      {/* Quick Navigation Cards */}
      <section className="py-10 bg-muted border-b border-border">
        <div className="container max-w-5xl">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {procedures.map((proc) => (
              <motion.a
                key={proc.id}
                variants={item}
                href={`#${proc.id}`}
                onClick={() => setActiveSection(proc.id)}
                className="group flex items-center gap-4 bg-card rounded-xl border border-border p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <proc.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-heading font-bold text-foreground text-sm leading-tight">{proc.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{proc.fee}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-8 bg-background">
        <div className="container max-w-5xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-start gap-4 rounded-2xl bg-accent/5 border border-accent/20 p-6"
          >
            <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
              <Info className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-foreground mb-1">Important Information</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                All payments should be made to the <strong className="text-foreground">UHPAB Stanbic Bank Account</strong>. 
                For bank account details, please refer to{" "}
                <a href="https://uhpab.go.ug/wp-content/uploads/2025/07/CIRCULAR-3-FOR-BANK-ACCOUNT-DETAILS.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold underline hover:text-primary/80 transition-colors">Circular 3: Bank Account Details</a>. 
                Original payment receipts must be submitted along with your application. Processing times may vary. 
                Please ensure all documents are complete before submission to avoid delays.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Procedure Sections */}
      <section className="py-10 md:py-16 bg-background relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container max-w-5xl relative space-y-12">
          {procedures.map((proc, procIndex) => (
            <motion.div
              key={proc.id}
              id={proc.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="scroll-mt-24"
            >
              <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6 md:p-8 border-b border-border">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <proc.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl md:text-2xl font-heading font-bold text-heading">{proc.title}</h2>
                      <p className="text-sm text-muted-foreground mt-1">{proc.subtitle}</p>
                    </div>
                    <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold">
                      {proc.fee}
                    </span>
                  </div>
                  {/* Mobile fee badge */}
                  <span className="sm:hidden inline-flex items-center px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold mt-3">
                    {proc.fee}
                  </span>
                </div>

                {/* Steps */}
                <div className="p-6 md:p-8">
                  <motion.ol
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="space-y-4"
                  >
                    {proc.steps.map((step, i) => (
                      <motion.li key={i} variants={item} className="flex gap-4 items-start group">
                        <div className="relative">
                          <span className="shrink-0 inline-flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary text-xs font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                            {i + 1}
                          </span>
                          {i < proc.steps.length - 1 && (
                            <div className="absolute top-8 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-border" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed pt-1.5">{step}</p>
                      </motion.li>
                    ))}
                  </motion.ol>

                  {/* Note */}
                  <div className="flex items-center gap-2 mt-6 pt-5 border-t border-border">
                    <AlertTriangle className="h-4 w-4 text-accent shrink-0" />
                    <p className="text-xs text-muted-foreground">
                      <strong className="text-foreground">Note:</strong> {proc.note}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default Guidelines;
