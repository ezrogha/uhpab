import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { FileCheck, ShieldCheck, FileWarning } from "lucide-react";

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

const ProcedureSection = ({
  icon: Icon,
  title,
  steps,
  delay = 0,
}: {
  icon: typeof FileCheck;
  title: string;
  steps: string[];
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="rounded-xl border border-border bg-card p-8 shadow-sm"
  >
    <div className="flex items-center gap-3 mb-6">
      <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <h2 className="font-heading font-bold text-foreground text-xl">{title}</h2>
    </div>
    <ol className="space-y-3">
      {steps.map((step, i) => (
        <li key={i} className="flex gap-3 items-start">
          <span className="shrink-0 inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold mt-0.5">
            {i + 1}
          </span>
          <p className="text-sm text-muted-foreground leading-relaxed">{step}</p>
        </li>
      ))}
    </ol>
  </motion.div>
);

const Guidelines = () => {
  return (
    <PageLayout title="Guidelines & Procedures" subtitle="Step-by-step procedures for certification, verification, and document replacement">
      <section className="py-16 bg-background">
        <div className="container max-w-4xl space-y-8">
          <ProcedureSection icon={FileCheck} title="Procedure for Certification of Academic Documents" steps={certificationSteps} />
          <ProcedureSection icon={ShieldCheck} title="Procedure for Verification of Academic Results" steps={verificationSteps} delay={0.1} />
          <ProcedureSection icon={FileWarning} title="Procedure for Replacement of Lost Academic Document" steps={replacementSteps} delay={0.2} />
        </div>
      </section>
    </PageLayout>
  );
};

export default Guidelines;
