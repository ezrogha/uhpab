import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Users, Building2, Briefcase, ShieldCheck } from "lucide-react";

const boardMembers = [
  { name: "Dr. Driwale Alfred", role: "Chairperson of the Board", detail: "Appointed by the Minister, working with the Ministry of Health", image: "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772480359/uhpab/image1_wn6xnd.jpg" },
  { name: "Mr. Kabaale Mohammed", role: "Board Member", detail: "Representing the Ministry responsible for Finance", image: "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772480357/uhpab/image3_ivrzls.jpg" },
  { name: "Mrs. Nimwesiga Christine", role: "Board Member", detail: "Representing health employers, Registrar of Uganda Nurses and Midwives Council", image: "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772480358/uhpab/image2_rdpbsv.jpg" },
  { name: "Professor Edward Kanyesigye", role: "Board Member", detail: "Representing health employers", image: "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772480356/uhpab/image5_gsckpy.jpg" },
  { name: "Ms. Nanziri Faridah", role: "Board Member", detail: "Representing health TVET employers", image: "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772480356/uhpab/image4_krvmre.jpg" },
  { name: "Sr. Carmel Abwot", role: "Board Member", detail: "Representing health employers", image: "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772480353/uhpab/image7_tmgz6w.jpg" },
  { name: "Mr. Wilber Tukamuhabwa", role: "Board Member", detail: "Representing heads of TVET providers offering health related programs", image: "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772480353/uhpab/image6_f8axlf.jpg" },
];

const topManagement = [
  { name: "Helen Mukakarisa Kataratambi (Mrs.)", role: "Executive Secretary", image: "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772480353/uhpab/image9_gpdy9c.jpg" },
  { name: "Juliet Nassiwa Twesigye (Mrs.)", role: "Deputy Executive Secretary – Assessment", image: "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772480352/uhpab/image8_wfgmbj.jpg" },
  { name: "Mr. Joseph Agondua", role: "Deputy Executive Secretary – Curricular", image: "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772480352/uhpab/image11_nftdpl.jpg" },
  { name: "Mr. George Ndiwalana", role: "Senior Manager Finance and Administration", image: "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772480352/uhpab/image10_x2hsbr.jpg" },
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
  { name: "Risk and Audit Management Committee", icon: ShieldCheck },
  { name: "Assessment and Security Committee", icon: ShieldCheck },
  { name: "Curriculum Development and Research Committee", icon: ShieldCheck },
  { name: "Finance, Administration and Appointments Committee", icon: ShieldCheck },
];

const managementCommittees = [
  "Top Management Committee", "Senior Management Committee", "Awards Committee",
  "Training Committee", "Rewards and Sanctions Committee", "Occupational Health and Safety Committee",
  "Information Technology Committee", "Research and Quality Assurance Committee",
  "Assessment Committee", "Project Development Committee", "Finance Committee",
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const Management = () => {
  return (
    <PageLayout title="Governance & Management" subtitle="The leadership structure guiding UHPAB's mandate">

      {/* ─── The Assessment Board ─── */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container max-w-6xl">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">The Assessment Board</h2>
            </div>
            <div className="w-16 h-1 bg-accent rounded-full mb-6" />
            <p className="text-muted-foreground leading-relaxed max-w-3xl mb-4">
              The Assessment Board is composed of <strong className="text-foreground">7 members</strong> as guided by section 81(2) of the TVET Act, 2025. It is responsible for policy making and oversight of the Board activities. It carries out its functions through four established committees under section 89(1) Committees of the TVET Act, 2025.
            </p>
          </motion.div>

          {/* Chairperson Feature Card */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="mt-10 mb-10 rounded-2xl overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/5 shadow-lg"
          >
            <div className="flex flex-col md:flex-row items-center gap-6 p-6 md:p-8">
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-2xl overflow-hidden shadow-md border-4 border-primary/20 shrink-0">
                <img src={boardMembers[0].image} alt={boardMembers[0].name} className="w-full h-full object-cover" />
              </div>
              <div className="text-center md:text-left">
                <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold mb-2">
                  {boardMembers[0].role}
                </span>
                <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground">{boardMembers[0].name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{boardMembers[0].detail}</p>
              </div>
            </div>
          </motion.div>

          {/* Other Board Members */}
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {boardMembers.slice(1).map((m) => (
              <motion.div key={m.name} variants={item} className="group rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-primary/10 shrink-0 group-hover:border-primary/30 transition-colors">
                    <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-sm leading-tight">{m.name}</h3>
                    <p className="text-xs font-semibold text-primary mt-1">{m.role}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-snug">{m.detail}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Board Committees ─── */}
      <section className="py-14 bg-muted">
        <div className="container max-w-6xl">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-accent" />
              </div>
              <h2 className="text-xl md:text-2xl font-heading font-bold text-heading">Board Committees</h2>
            </div>
            <div className="w-16 h-1 bg-accent rounded-full mb-6" />
            <p className="text-muted-foreground leading-relaxed max-w-3xl mb-8">
              The Board carries out its functions through four established committees under section 89(1) of the TVET Act, 2025.
            </p>
          </motion.div>
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {boardCommittees.map((c) => (
              <motion.div key={c.name} variants={item} className="flex items-center gap-4 bg-card rounded-xl border border-border px-6 py-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-9 w-9 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <c.icon className="h-4 w-4 text-accent" />
                </div>
                <span className="text-sm text-foreground font-medium">{c.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Top Management ─── */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container max-w-6xl">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-heading">The Secretariat</h2>
            </div>
            <div className="w-16 h-1 bg-accent rounded-full mb-6" />
            <p className="text-muted-foreground leading-relaxed max-w-3xl mb-4">
              The Secretariat is headed by an Executive Secretary, as guided by Section 81(6) of the TVET Act, 2025. The Top Management is the top administrative organ of UHPAB. It is composed of technical departments and administrative unit heads, responsible for all management and administrative operations of the Board.
            </p>
          </motion.div>

          {/* Executive Secretary Feature */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="mt-10 mb-10 rounded-2xl overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/5 shadow-lg"
          >
            <div className="flex flex-col md:flex-row items-center gap-6 p-6 md:p-8">
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-2xl overflow-hidden shadow-md border-4 border-primary/20 shrink-0">
                <img src={topManagement[0].image} alt={topManagement[0].name} className="w-full h-full object-cover" />
              </div>
              <div className="text-center md:text-left">
                <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold mb-2">
                  {topManagement[0].role}
                </span>
                <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground">{topManagement[0].name}</h3>
              </div>
            </div>
          </motion.div>

          {/* Other Top Management */}
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">
            {topManagement.slice(1).map((m) => (
              <motion.div key={m.name} variants={item} className="group rounded-xl border-2 border-primary/15 bg-primary/5 p-5 text-center hover:border-primary/30 hover:shadow-md transition-all">
                <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-primary/10 mx-auto mb-3 group-hover:border-primary/30 transition-colors">
                  <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-sm">{m.name}</h3>
                <p className="text-xs text-primary font-semibold mt-1">{m.role}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Other Members of Management */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h3 className="text-xl font-heading font-bold text-heading mb-6">Other Members of Top Management</h3>
          </motion.div>
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {otherManagement.map((m) => (
              <motion.div key={m.name} variants={item} className="rounded-lg border border-border bg-card p-4 shadow-sm hover:shadow-md transition-shadow">
                <h4 className="font-semibold text-foreground text-sm">{m.name}</h4>
                <p className="text-xs text-muted-foreground mt-1">{m.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Management Committees ─── */}
      <section className="py-14 bg-muted">
        <div className="container max-w-6xl">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-accent" />
              </div>
              <h2 className="text-xl md:text-2xl font-heading font-bold text-heading">Management Committees</h2>
            </div>
            <div className="w-16 h-1 bg-accent rounded-full mb-6" />
            <p className="text-muted-foreground leading-relaxed max-w-3xl mb-8">
              Management has set up the following 11 committees to steer specific roles before consideration by Top Management.
            </p>
          </motion.div>
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {managementCommittees.map((c, i) => (
              <motion.div key={c} variants={item} className="flex items-center gap-3 bg-card rounded-xl border border-border px-5 py-4 shadow-sm hover:shadow-md transition-shadow">
                <span className="shrink-0 inline-flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground text-xs font-bold">{i + 1}</span>
                <span className="text-sm text-foreground font-medium">{c}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Management;
