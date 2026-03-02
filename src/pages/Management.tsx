import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Users, Building2 } from "lucide-react";

const boardMembers = [
  { name: "Dr. Driwale Alfred", role: "Chairperson of the Board", detail: "Appointed by the Minister, working with the Ministry of Health" },
  { name: "Mr. Kabaale Mohammed", role: "Board Member", detail: "Representing the Ministry responsible for Finance" },
  { name: "Mrs. Nimwesiga Christine", role: "Board Member", detail: "Representing health employers, Registrar of Uganda Nurses and Midwives Council" },
  { name: "Professor Edward Kanyesigye", role: "Board Member", detail: "Representing health employers" },
  { name: "Ms. Nanziri Faridah", role: "Board Member", detail: "Representing health TVET employers" },
  { name: "Sr. Carmel Abwot", role: "Board Member", detail: "Representing health employers" },
  { name: "Mr. Wilber Tukamuhabwa", role: "Board Member", detail: "Representing heads of TVET providers offering health related programs" },
];

const topManagement = [
  { name: "Helen Mukakarisa Kataratambi (Mrs.)", role: "Executive Secretary" },
  { name: "Juliet Nassiwa Twesigye (Mrs.)", role: "Deputy Executive Secretary – Assessment" },
  { name: "Mr. Joseph Agondua", role: "Deputy Executive Secretary – Curricular" },
  { name: "Mr. George Ndiwalana", role: "Senior Manager Finance and Administration" },
];

const otherManagement = [
  { name: "Mrs. Betty Masengere Makumbi", role: "Principal Assessment Officer, Test Development – Nursing & Midwifery / Acting Manager, Test Development" },
  { name: "Mr. Semei Ssenkabirwa", role: "Principal Accountant / Acting Manager Finance and Accounts" },
  { name: "Mrs. Juliet Bakeine", role: "Principal Personal Assistant to the Executive Secretary" },
  { name: "Mrs. Irene Kiprop", role: "Principal Assessment Officer – Administration" },
  { name: "Mr. Kenneth Bigabwa", role: "Principal Quality Assurance Officer" },
  { name: "Ms. Agnes N. Wadda", role: "Principal Communication Officer" },
  { name: "Mr. Daniel Rukundo", role: "Principal Internal Auditor" },
  { name: "Ms. Veronica Kabasinguzi", role: "Principal Assessment Officer – Allied Health Professions" },
  { name: "Ms. Racheal Nassaazi", role: "Principal Administrative Officer" },
  { name: "Sr. Prossy Naturinda", role: "Principal Information Technology Officer" },
  { name: "Mrs. Natalia Annet Ssebugenyi", role: "Principal Research Officer" },
  { name: "Dr. Julius Kamwesiga", role: "Principal Curriculum Officer" },
  { name: "Mrs. Justine Namara", role: "Principal Procurement Officer" },
  { name: "Ms. Otana Ruth", role: "Principal Manuscript Officer" },
  { name: "Mrs. Jane Nakajubi", role: "Principal Planner" },
  { name: "Ms. Stella Wanda", role: "Principal Human Resource Officer" },
];

const boardCommittees = [
  "Risk and Audit Management Committee",
  "Assessment and Security Committee",
  "Curriculum Development and Research Committee",
  "Finance, Administration and Appointments Committee",
];

const managementCommittees = [
  "Top Management Committee", "Senior Management Committee", "Awards Committee",
  "Training Committee", "Rewards and Sanctions Committee", "Occupational Health and Safety Committee",
  "Information Technology Committee", "Research and Quality Assurance Committee",
  "Assessment Committee", "Project Development Committee", "Finance Committee",
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

const Management = () => {
  return (
    <PageLayout title="Governance & Management" subtitle="The leadership structure guiding UHPAB's mandate">
      {/* Board */}
      <section className="py-16 bg-background">
        <div className="container max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-2">
              <Users className="h-6 w-6 text-primary" />
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">The Assessment Board</h2>
            </div>
            <p className="text-muted-foreground mb-8">
              Composed of 7 members as guided by section 81(2) of the TVET Act, 2025. Responsible for policy making and oversight of Board activities.
            </p>
            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {boardMembers.map((m) => (
                <motion.div key={m.name} variants={item} className="rounded-lg border border-border bg-card p-5 shadow-sm">
                  <h3 className="font-heading font-bold text-foreground">{m.name}</h3>
                  <p className="text-sm font-semibold text-primary mt-1">{m.role}</p>
                  <p className="text-xs text-muted-foreground mt-1">{m.detail}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Board Committees */}
      <section className="py-12 bg-muted">
        <div className="container max-w-5xl">
          <h2 className="text-xl font-heading font-bold text-heading mb-6">Board Committees</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {boardCommittees.map((c) => (
              <div key={c} className="flex items-center gap-3 bg-card rounded-lg border border-border px-5 py-3">
                <Building2 className="h-4 w-4 text-accent shrink-0" />
                <span className="text-sm text-foreground font-medium">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Management */}
      <section className="py-16 bg-background">
        <div className="container max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading mb-8">Top Management</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {topManagement.map((m) => (
              <div key={m.name} className="rounded-lg border-2 border-primary/20 bg-primary/5 p-5">
                <h3 className="font-heading font-bold text-foreground">{m.name}</h3>
                <p className="text-sm text-primary font-semibold mt-1">{m.role}</p>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-heading font-bold text-heading mb-6">Other Members of Top Management</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {otherManagement.map((m) => (
              <div key={m.name} className="rounded-lg border border-border bg-card p-4 shadow-sm">
                <h4 className="font-semibold text-foreground text-sm">{m.name}</h4>
                <p className="text-xs text-muted-foreground mt-1">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management Committees */}
      <section className="py-12 bg-muted">
        <div className="container max-w-5xl">
          <h2 className="text-xl font-heading font-bold text-heading mb-6">Management Committees</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {managementCommittees.map((c, i) => (
              <div key={c} className="flex items-center gap-3 bg-card rounded-lg border border-border px-4 py-3">
                <span className="shrink-0 inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">{i + 1}</span>
                <span className="text-sm text-foreground">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Management;
