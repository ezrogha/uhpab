import { useState, useMemo } from "react";
import PageLayout from "@/components/PageLayout";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Building2, MapPin, Hash, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const centres = [
  "ACCESS HEALTH TRAINING INSTITUTE NAKASEKE", "AGA KHAN UNIVERSITY SCHOOL OF NURSING AND MIDWIFERY",
  "AGULE INSTITUTE OF HEALTH SCIENCES AND MANAGEMENT", "AGULE SCHOOL OF MEDICAL LABORATORY TECHNICIANS",
  "AKALO SCHOOL OF NURSING AND MIDWIFERY", "ALICE ANUME MEMORIAL SCHOOL OF NURSING AND MIDWIFERY",
  "ALL SAINTS INSTITUTE OF HEALTH SCIENCES", "AMG BUGONGI COLLEGE OF NURSING AND MIDWIFERY",
  "ANNE NEHMA MEMORIAL INTERNATIONAL HEALTH SCIENCE INSTITUTE", "ARUA INSTITUTE OF HEALTH SCIENCES",
  "ARUA SCHOOL OF COMPREHENSIVE NURSING", "BISHOP STUART UNIVERSITY",
  "BUDDU SCHOOL OF NURSING AND HEALTH SCIENCES", "BUGEMA UNIVERSITY – SCHOOL OF HEALTH AND NATURAL SCIENCES",
  "BUGEMBE INSTITUTE OF HEALTH SCIENCES", "BUGIRI HEALTH SCIENCES INSTITUTE",
  "BUKEDEA COLLEGE OF HEALTH SCIENCES", "BUKEDEA HEALTH INSTITUTE",
  "BULOBA COLLEGE OF HEALTH SCIENCES", "BUNDIBUGYO SCHOOL OF NURSING AND MIDWIFERY",
  "BUSOGA SCHOOL OF HEALTH SCIENCES AND MANAGEMENT", "BUTABIKA SCHOOL OF PSYCHIATRIC NURSING",
  "BWERA SCHOOL OF HEALTH SCIENCES", "BWERA SCHOOL OF NURSING AND MIDWIFERY",
  "BWEYALE SCHOOL OF NURSING AND MIDWIFERY", "CENTRAL INSTITUTE OF HEALTH SCIENCES",
  "CENTRAL SCHOOL OF ALLIED HEALTH SCIENCES WAKISO", "CHEMEQUIP INSTITUTE OF HEALTH SCIENCES – FORT PORTAL",
  "CHEMEQUIP MEDICAL LABORATORY TRAINING SCHOOL – ISHAKA", "CHEMEQUIP MEDICAL LABORATORY TRAINING SCHOOL – WAKISO",
  "CLEVELAND SCHOOL OF NURSING AND MIDWIFERY", "DAF SCHOOL OF NURSING AND MIDWIFERY",
  "DEFENCE FORCES' INSTITUTE OF HEALTH SCIENCES", "DOKOLO SCHOOL OF NURSING AND MIDWIFERY",
  "DOUBLE CURE SCHOOL OF NURSING AND MIDWIFERY", "ELGON INTERNATIONAL HEALTH INSTITUTE – MBALE",
  "EVELYN HEALTH TRAINING INSTITUTE", "FINS MEDICAL UNIVERSITY",
  "FLORENCE NIGHTINGALE SCHOOL OF NURSING AND MIDWIFERY", "FORTPORTAL COLLEGE OF HEALTH SCIENCES",
  "FORTPORTAL INTERNATIONAL NURSING SCHOOL", "FR. BASH FOUNDATION COLLEGE OF HEALTH SCIENCES",
  "FREDA MAMKIROR OMASWA HEALTH AND COMMUNITY INSTITUTE", "GOMBA INSTITUTE OF HEALTH SCIENCES",
  "GOOD SAMARITAN INTERNATIONAL SCHOOL OF NURSING", "GULU COLLEGE OF HEALTH SCIENCES",
  "GULU INSTITUTE OF HEALTH SCIENCES", "GULU SCHOOL OF NURSING",
  "HOIMA SCHOOL OF NURSING AND MIDWIFERY", "IBANDA SCHOOL OF MIDWIFERY AND COMPREHENSIVE NURSING",
  "IGANGA SCHOOL OF NURSING AND MIDWIFERY", "INDIAN INSTITUTE OF HEALTH AND ALLIED SCIENCES",
  "INTERNATIONAL INSTITUTE OF HEALTH SCIENCES JINJA", "INTERNATIONAL PARAMEDICAL INSTITUTE – MAYA",
  "INTERNATIONAL SCHOOL OF NURSING AND MIDWIFERY – MAYA", "ISHAKA ADVENTIST SCHOOL OF ALLIED HEALTH SCIENCES",
  "ISHAKA ADVENTIST SCHOOL OF NURSING", "ISLAMIC UNIVERSITY IN UGANDA – KABOJJA SCHOOL OF NURSING AND MIDWIFERY",
  "ISLAMIC UNIVERSITY IN UGANDA SCHOOL OF NURSING – MBALE", "JERUSALEM INSTITUTE OF HEALTH SCIENCES",
  "JERUSALEM SCHOOL OF NURSING", "JINJA SCHOOL OF NURSING AND MIDWIFERY",
  "JOHN FISHER INSTITUTE OF HEALTH SCIENCES", "JOHNASS INTERNATIONAL COLLEGE OF HEALTH SCIENCES",
  "KAABONG COLLEGE OF NURSING AND MIDWIFERY", "KABALE SCHOOL OF COMPREHENSIVE NURSING",
  "KAGANDO SCHOOL OF MEDICAL LABORATORY TECHNOLOGY", "KAGANDO SCHOOL OF NURSING AND MIDWIFERY",
  "KAKIRI INSTITUTE OF HEALTH SCIENCES", "KALUNGI SCHOOL OF NURSING",
  "KAMPALA INSTITUTE OF HEALTH PROFESSIONALS", "KAMPALA INSTITUTE OF SCIENCE AND TECHNOLOGY",
  "KAMPALA INTERNATIONAL UNIVERSITY (KIU) WESTERN CAMPUS", "KAMPALA PARAMEDIX INSTITUTE",
  "KAMPALA SCHOOL OF HEALTH SCIENCES", "KAMPALA SCHOOL OF PARAMEDICALS",
  "KAMPALA UNIVERSITY SCHOOL OF NURSING", "KAROLI LWANGA INSTITUTE OF HEALTH SCIENCES – NYAKIBALE",
  "KAWEMPE COMMUNITY SCHOOL OF HEALTH SCIENCES", "KIBOGA SCHOOL OF NURSING AND MIDWIFERY",
  "KIBULI MUSLIM HOSPITAL HEALTH TRAINING SCHOOLS", "KIDOKO SCHOOL OF NURSING AND MIDWIFERY",
  "KING JAMES SCHOOL OF NURSING AND MIDWIFERY", "KIREKA NURSING AND MIDWIFERY TRAINING SCHOOL",
  "KIRYOKYA COLLEGE OF HEALTH SCIENCES – MITYANA", "KISIIZI SCHOOL OF NURSING",
  "KISORO INSTITUTE OF HEALTH SCIENCES", "KITGUM MIDWIFERY AND NURSING TRAINING SCHOOL",
  "KITUUZA SCHOOL OF NURSING AND MIDWIFERY", "KIWOKO MEDICAL LABORATORY TRAINING SCHOOL",
  "KIWOKO SCHOOL OF NURSING AND MIDWIFERY", "KOBOKO INSTITUTE OF HEALTH SCIENCES",
  "KULUVA SCHOOL OF COMPREHENSIVE NURSING", "KUMI INSTITUTE OF ALLIED HEALTH SCIENCES",
  "KUMI SCHOOL OF NURSING AND MIDWIFERY", "KYETUME SCHOOL OF NURSING AND MIDWIFERY",
  "LECHO SCHOOL OF NURSING AND MIDWIFERY", "LEURA SCHOOL OF NURSING AND MIDWIFERY",
  "LIFESPRING INSTITUTE OF NURSING AND HEALTH SCIENCES", "LIRA INSTITUTE OF HEALTH AND MANAGEMENT SCIENCES",
  "LIRA SCHOOL OF COMPREHENSIVE NURSING", "LUBAGA HOSPITAL TRAINING SCHOOLS",
  "LUBEGA INSTITUTE OF NURSING AND MEDICAL SCIENCES", "LUBEGA SCHOOL OF HEALTH PROFESSIONALS",
  "LUGAZI INSTITUTE OF MEDICAL EDUCATION AND MANAGEMENT", "LUGAZI SCHOOL OF NURSING AND MIDWIFERY",
  "LUWERO SCHOOL OF NURSING AND MIDWIFERY", "LUZIIBANGI INTERNATIONAL SCHOOL OF NURSING AND MIDWIFERY",
  "LYANTONDE SCHOOL OF NURSING AND MIDWIFERY", "MAGANJO SCHOOL OF NURSING AND MIDWIFERY",
  "MAKERERE BUSINESS TRAINING CENTER", "MANSOOR COLLEGE OF HEALTH SCIENCES",
  "MARACHA SCHOOL OF NURSING AND MIDWIFERY", "MASAKA SCHOOL OF COMPREHENSIVE NURSING",
  "MASAKA SCHOOL OF NURSING AND HEALTH SCIENCES", "MASULITA MEDICAL LABORATORY TRAINING SCHOOL",
  "MATER ECCLESIAE SCHOOL OF NURSING AND MIDWIFERY – LUWERO", "MAYANJA MEMORIAL MEDICAL TRAINING INSTITUTE",
  "MBALE COLLEGE OF HEALTH SCIENCES", "MBALE SCHOOL OF NURSING AND MIDWIFERY",
  "MBARARA INSTITUTE OF HEALTH SCIENCES AND MANAGEMENT", "MEDICAL LABORATORY TRAINING SCHOOL JINJA",
  "MEDICARE HEALTH PROFESSIONALS COLLEGE", "MENGO HOSPITAL MEDICAL LABORATORY TRAINING SCHOOL",
  "MENGO SCHOOL OF NURSING AND MIDWIFERY", "MENGO SCHOOL OF SCIENCE AND TECHNOLOGY",
  "MERIDIAN INSTITUTE OF NURSING AND HEALTH PROFESSIONALS", "METROPOLITAN SCHOOL OF NURSING AND MIDWIFERY",
  "MILDMAY INSTITUTE OF HEALTH SCIENCES", "MILDMAY UGANDA SCHOOL OF NURSING",
  "MITYANA INSTITUTE OF NURSING AND MIDWIFERY", "MITYANA SCHOOL OF MEDICAL LABORATORY TECHNOLOGY",
  "MOTHER MARY SCHOOL OF HEALTH SCIENCE", "MOYO SCHOOL OF HEALTH PROFESSIONALS",
  "MOYO SCHOOL OF NURSING AND MIDWIFERY", "MT. ELGON SCHOOL OF NURSING AND MIDWIFERY",
  "MT. ST. MARY'S COLLEGE OF HEALTH SCIENCES", "MUBENDE ANSWERED PRAYERS SCHOOL OF NURSING AND MIDWIFERY",
  "MUBENDE INSTITUTE OF NURSING AND MIDWIFERY", "MUKONO DIOCESE SCHOOL OF NURSING",
  "MUKONO SCHOOL OF HEALTH SCIENCES", "MULAGO SCHOOL OF NURSING AND MIDWIFERY",
  "MUTOLERE SCHOOL OF NURSING AND MIDWIFERY", "NGORA HOSPITAL – SCHOOL OF NURSING AND MIDWIFERY",
  "NKUMBA UNIVERSITY INSTITUTE OF NURSING AND MIDWIFERY", "NTUNGAMO HEALTH TRAINING INSTITUTE",
  "OPHTHALMIC CLINICAL OFFICERS' TRAINING SCHOOL – JINJA", "PAK MEMORIAL TRINITY INSTITUTE OF NURSING AND MIDWIFERY",
  "PRIME SCHOOL OF NURSING AND MIDWIFERY – KYENJOJO", "PUBLIC HEALTH NURSES' COLLEGE – KYAMBOGO",
  "RAKAI COMMUNITY SCHOOL OF NURSING", "RUGARAMA SCHOOL OF NURSING AND MIDWIFERY",
  "RUKUNGIRI INSTITUTE OF HEALTH AND MANAGEMENT SCIENCES", "RWENZORI SCHOOL OF NURSING AND MIDWIFERY",
  "SALEM SCHOOL OF NURSING", "SAMI HEALTH SCIENCE INSTITUTE – NKOZI",
  "SCHOOL OF HYGIENE – MBALE", "SCHOOL OF PSYCHIATRIC CLINICAL OFFICERS – BUTABIKA",
  "SEMBABULE SCHOOL OF NURSING AND MIDWIFERY", "SHAMMAH INTERNATIONAL INSTITUTE OF HEALTH SCIENCES",
  "SIR ALBERT COOK MEMORIAL LABORATORY INSTITUTE – TORORO", "SOROTI PHARMACEUTICAL TRAINING COLLEGE",
  "SOROTI SCHOOL OF COMPREHENSIVE NURSING", "SOROTI SCHOOL OF HEALTH SCIENCES",
  "ST. ALOSIOUS MUBENDE INSTITUTE OF NURSING AND MIDWIFERY", "ST. AMBROSE INSTITUTE OF HEALTH SCIENCES – KAGADI",
  "ST. ANDREA KAAHWA INSTITUTE OF HEALTH SCIENCES – KAKUMIRO", "ST. ELIZA SCHOOL OF NURSING AND MIDWIFERY",
  "ST. ELIZABETH INSTITUTE OF NURSING AND MIDWIFERY", "ST. ELIZABETH'S INSTITUTE OF HEALTH PROFESSIONALS – MUKONO",
  "ST. FRANCIS HOSPITAL NSAMBYA TRAINING SCHOOL", "ST. FRANCIS NYENGA SCHOOL OF NURSING",
  "ST. FRANCIS SCHOOL OF HEALTH SCIENCES", "ST. GERTRUDE SCHOOL OF NURSING AND MIDWIFERY",
  "ST. JOHN SCHOOL OF NURSING", "ST. JOSEPH'S HOSPITAL KITOVU SCHOOL OF NURSING AND MIDWIFERY",
  "ST. JOSEPH'S HOSPITAL KITOVU HEALTH TRAINING SCHOOL", "ST. JOSEPH'S HOSPITAL KITGUM NURSING AND MIDWIFERY SCHOOL",
  "ST. JOSEPH'S KAMULI SCHOOL OF MIDWIFERY AND NURSING", "ST. JOSEPH'S SCHOOL OF MEDICAL LABORATORY – MARACHA",
  "ST. KIZITO HOSPITAL – MATANY SCHOOL OF NURSING", "ST. LAWRENCE VILLA MARIA SCHOOL OF NURSING AND MIDWIFERY",
  "ST. MARK'S NURSING SCHOOL", "ST. MARTIN INSTITUTE OF HEALTH SCIENCES MUNTEME",
  "ST. MARY'S HOSPITAL – LACOR HEALTH TRAINING INSTITUTE", "ST. MARY'S INSTITUTE OF HEALTH SCIENCES – KOLE",
  "ST. MARY'S MIDWIFERY SCHOOL – KALONGO", "ST. MATHIAS SCHOOL OF NURSING AND MIDWIFERY – RUBIRIZI",
  "ST. PANTILEMON ORTHODOX HEALTH TRAINING INSTITUTE WOBULENZI", "ST. PETER'S SCHOOL OF NURSING AND MIDWIFERY FOUNDATION",
  "ST. PETER'S UNIVERSITY SCHOOL OF NURSING AND MIDWIFERY", "ST. REGINA COLLEGE OF HEALTH PROFESSIONALS",
  "ST. VINCENT COLLEGE OF HEALTH SCIENCES", "THE HARVEY INSTITUTE OF HEALTH SCIENCES – NKOZI",
  "TROPICAL INSTITUTE OF ALLIED HEALTH SCIENCES – NAMUGONGO", "TUMU MEDICAL TRAINING INSTITUTE",
  "UGANDA CHRISTIAN INSTITUTE SCHOOL OF NURSING AND MIDWIFERY", "UGANDA COLLEGE OF HEALTH SCIENCES – BWINDI",
  "UGANDA INSTITUTE OF ALLIED HEALTH AND MANAGEMENT SCIENCES", "UGANDA MARTYRS SCHOOL OF NURSING AND MIDWIFERY KALIRO",
  "UGANDA NURSING SCHOOL BWINDI", "VICTORIA SCHOOL OF NURSING AND MIDWIFERY – LIRA",
  "VINE PARAMEDICAL SCHOOL", "VIRIKA SCHOOL OF NURSING AND MIDWIFERY",
  "WAKISO COMPREHENSIVE INSTITUTE OF HEALTH SCIENCES", "AVANCE INSTITUTE OF HEALTH SCIENCES",
  "AYIKO INSTITUTE OF HEALTH SCIENCES", "FLORENCE NIGHTINGALE SCHOOL OF NURSING AND MIDWIFERY – KITGUM",
  "GALILEE HEALTH INSTITUTE", "IBANDA INSTITUTE OF HEALTH SCIENCES",
  "LAMACIA INSTITUTE OF HEALTH SCIENCES", "MOSAF INSTITUTE OF HEALTH SCIENCES",
  "ST. PATRICK SCHOOL OF HEALTH SCIENCES", "SYNERGY INSTITUTE OF NURSING AND MIDWIFERY",
  "TEAM UNIVERSITY", "TORORO SCHOOL OF HEALTH SCIENCES",
  "UNIVERSITY OF KISUBI SCHOOL OF NURSING AND MIDWIFERY", "MUBENDE INSTITUTE OF HEALTH SCIENCES",
  "MBARARA HEALTH PROFESSIONALS INSTITUTE", "ROCK INSTITUTE OF HEALTH SCIENCES – TORORO",
  "ST. JOSEPH HEALTH AND MANAGEMENT INSTITUTE",
];

const centresWithCodes = centres.map((name, i) => ({
  code: `U${String(i + 1).padStart(3, "0")}`,
  name,
}));

const ITEMS_PER_PAGE = 30;

const AssessmentCentres = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return centresWithCodes.filter((c) => {
      const matchesSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.code.toLowerCase().includes(search.toLowerCase());
      const matchesLetter = selectedLetter ? c.name.startsWith(selectedLetter) : true;
      return matchesSearch && matchesLetter;
    });
  }, [search, selectedLetter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const availableLetters = useMemo(() => {
    const letters = new Set(centresWithCodes.map((c) => c.name[0]));
    return letters;
  }, []);

  const handleLetterClick = (letter: string) => {
    setSelectedLetter(selectedLetter === letter ? null : letter);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
    setSelectedLetter(null);
  };

  return (
    <PageLayout title="Accredited Assessment Centres" subtitle={`${centres.length} accredited TVET provider institutions across Uganda`}>
      <section className="py-16 bg-background">
        <div className="container max-w-6xl">
          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10"
          >
            {[
              { label: "Total Centres", value: centres.length, icon: Building2 },
              { label: "Centre Codes", value: "U001 – U221", icon: Hash },
              { label: "Nationwide", value: "All Regions", icon: MapPin },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative mb-6 max-w-lg mx-auto"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search by centre name or code (e.g. U045)..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-12 h-12 text-base rounded-xl border-border"
            />
          </motion.div>

          {/* Alphabet filter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-1 mb-8"
          >
            {alphabet.map((letter) => {
              const isAvailable = availableLetters.has(letter);
              const isActive = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  onClick={() => isAvailable && handleLetterClick(letter)}
                  disabled={!isAvailable}
                  className={`w-8 h-8 rounded-md text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md scale-110"
                      : isAvailable
                      ? "bg-muted text-foreground hover:bg-primary/10 hover:text-primary"
                      : "bg-muted/40 text-muted-foreground/40 cursor-not-allowed"
                  }`}
                >
                  {letter}
                </button>
              );
            })}
            {selectedLetter && (
              <button
                onClick={() => { setSelectedLetter(null); setCurrentPage(1); }}
                className="ml-2 px-3 h-8 rounded-md text-xs font-medium bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
              >
                Clear
              </button>
            )}
          </motion.div>

          {/* Results count */}
          <p className="text-sm text-muted-foreground text-center mb-6">
            Showing {paginated.length} of {filtered.length} centres
            {selectedLetter && <span> starting with "<strong>{selectedLetter}</strong>"</span>}
            {search && <span> matching "<strong>{search}</strong>"</span>}
          </p>

          {/* Centre cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentPage}-${selectedLetter}-${search}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
            >
              {paginated.map((c, i) => (
                <motion.div
                  key={c.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                  className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-200"
                >
                  <Badge variant="outline" className="shrink-0 mt-0.5 font-mono text-xs bg-primary/5 text-primary border-primary/20">
                    {c.code}
                  </Badge>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground leading-snug group-hover:text-primary transition-colors">
                      {c.name}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <Building2 className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">No centres found</p>
              <p className="text-muted-foreground/60 text-sm mt-1">Try adjusting your search or filter</p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`h-8 w-8 rounded-md text-sm font-medium transition-all ${
                      currentPage === page
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default AssessmentCentres;
