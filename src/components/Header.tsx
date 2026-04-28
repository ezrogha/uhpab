import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LOGO_URL = "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772467438/uhpab/THE_LOGO_BG-01_fji7xd.png";
const COAT_OF_ARMS = "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772468023/uhpab/TRANSPARENT_EMBLEM_xicyo3.png";

const navItems = [
  { label: "HOME", href: "/" },
  {
    label: "ABOUT US", href: "/about", children: [
      { label: "Who We Are", href: "/about" },
      { label: "Management", href: "/management" },
    ]
  },
  {
    label: "ASSESSMENTS", href: "/assessments", children: [
      { label: "Time Tables", href: "/timetables" },
      { label: "Examined Courses", href: "/examined-courses" },
      { label: "Forms", href: "/forms" },
    ]
  },
  { label: "ASSESSMENT CENTRES", href: "/assessment-centres" },
  { label: "PROGRAMS", href: "/programs" },
  { label: "GUIDELINES", href: "/guidelines" },
  { label: "OPPORTUNITIES", href: "/opportunities" },
  {
    label: "PUBLICATIONS", href: "/publications", children: [
      { label: "Publications", href: "/publications" },
      { label: "Circulars", href: "/circulars" },
    ]
  },
  { label: "CONTACT US", href: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? "shadow-xl" : "shadow-md"}`}>
      {/* Logo Bar */}
      <div className="relative bg-gradient-to-r from-background via-background to-muted overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary via-accent to-primary" />

        <div className="container relative flex items-center justify-between py-3">
          <a href="/" className="flex items-center gap-4 group">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-lg scale-125 group-hover:bg-primary/20 transition-colors duration-500" />
              {/* <img
                src={COAT_OF_ARMS}
                alt="Uganda Coat of Arms"
                className="hidden md:block h-16 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
              /> */}
              <img src={LOGO_URL} alt="UHPAB Logo" className="relative h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-heading font-bold text-foreground leading-tight tracking-tight">
                UGANDA HEALTH PROFESSIONS
                <br />
                <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">ASSESSMENT BOARD</span>
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="inline-block w-6 h-[2px] bg-accent rounded-full" />
                <p className="text-xs text-muted-foreground italic tracking-wide">For a Competent Health Workforce</p>
              </div>
            </div>
          </a>

          <div className="flex items-center gap-5">
            {/* Quick action pills - desktop */}
            <div className="hidden xl:flex items-center gap-2">
              <a
                href="#"
                className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
              >
                Online Candidate Registration
              </a>
              <a
                href="/assessment-centres"
                className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full bg-accent/10 text-accent hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
              >
                Assessment Centres
              </a>
            </div>
            {/* <img src={LOGO_URL} alt="UHPAB Logo" className="relative h-16 w-auto object-contain group-hover:scale-105 transition-transform duration-300" /> */}
            <img
                src={COAT_OF_ARMS}
                alt="Uganda Coat of Arms"
                className="hidden md:block h-16 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
              />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-nav text-nav-foreground relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/5 to-transparent pointer-events-none" />
        <div className="container relative flex items-center justify-between">
          <ul className="hidden lg:flex items-center">
            {navItems.map((item) => (
              <li key={item.label} className="group relative">
                <a
                  href={item.href}
                  className="relative flex items-center gap-1 px-4 py-3.5 text-sm font-semibold tracking-wide transition-colors hover:bg-primary-foreground/10
                    after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-[2px] after:bg-accent after:rounded-full after:transition-all after:duration-300
                    hover:after:w-3/4"
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180 duration-200" />}
                </a>
                {item.children && (
                  <ul className="absolute left-0 top-full z-50 hidden min-w-[200px] bg-nav shadow-xl rounded-b-lg overflow-hidden group-hover:block border-t-2 border-accent">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <a
                          href={child.href}
                          className="block px-4 py-2.5 text-sm transition-colors hover:bg-primary-foreground/10 hover:text-accent hover:pl-5 duration-200"
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-3 text-nav-foreground"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-primary-foreground/10"
            >
              {navItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-b border-primary-foreground/5"
                >
                  {item.children ? (
                    <>
                      <button
                        onClick={() => setExpandedMobile(expandedMobile === item.label ? null : item.label)}
                        className="flex items-center justify-between w-full px-6 py-3 text-sm font-semibold hover:bg-primary-foreground/10 transition-all duration-200"
                      >
                        {item.label}
                        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${expandedMobile === item.label ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {expandedMobile === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden bg-primary-foreground/5"
                          >
                            {item.children.map((child) => (
                              <a
                                key={child.label}
                                href={child.href}
                                className="block px-10 py-2.5 text-sm hover:bg-primary-foreground/10 hover:text-accent transition-colors duration-200"
                              >
                                {child.label}
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <a
                      href={item.href}
                      className="block px-6 py-3 text-sm font-semibold hover:bg-primary-foreground/10 hover:pl-8 transition-all duration-200"
                    >
                      {item.label}
                    </a>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
