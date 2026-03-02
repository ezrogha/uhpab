import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const LOGO_URL = "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772467438/uhpab/THE_LOGO_BG-01_fji7xd.png";
const COAT_OF_ARMS = "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772468023/uhpab/TRANSPARENT_EMBLEM_xicyo3.png";

const navItems = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about", children: [
    { label: "Who We Are", href: "/about" },
    { label: "Management", href: "/management" },
    
  ]},
  { label: "EXAMINATIONS", href: "/examinations", children: [
    { label: "Time Tables", href: "/timetables" },
    { label: "Examined Courses", href: "/examined-courses" },
    { label: "Forms", href: "/forms" },
  ]},
  { label: "ASSESSMENT CENTRES", href: "/assessment-centres" },
  { label: "PROGRAMS", href: "/programs" },
  { label: "GUIDELINES", href: "/guidelines" },
  { label: "OPPORTUNITIES", href: "/opportunities" },
  { label: "PUBLICATIONS", href: "/publications", children: [
    { label: "Publications", href: "/publications" },
    { label: "Circulars", href: "/circulars" },
  ]},
  { label: "CONTACT US", href: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shadow-lg">
      {/* Logo Bar */}
      <div className="bg-background py-3">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={LOGO_URL} alt="UHPAB Logo" className="h-16 w-auto object-contain" />
            <div className="hidden sm:block">
              <h1 className="text-lg font-heading font-bold text-foreground leading-tight">
                UGANDA HEALTH PROFESSIONS<br />ASSESSMENT BOARD
              </h1>
              <p className="text-xs text-muted-foreground italic">For a Competent Health Workforce</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <img src={COAT_OF_ARMS} alt="Uganda Coat of Arms" className="hidden md:block h-16 w-auto object-contain" />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-nav text-nav-foreground">
        <div className="container flex items-center justify-between">
          <ul className="hidden lg:flex items-center">
            {navItems.map((item) => (
              <li key={item.label} className="group relative">
                <a
                  href={item.href}
                  className="flex items-center gap-1 px-4 py-3 text-sm font-semibold tracking-wide transition-colors hover:bg-primary-foreground/10"
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-3 w-3" />}
                </a>
                {item.children && (
                  <ul className="absolute left-0 top-full z-50 hidden min-w-[200px] bg-nav shadow-xl group-hover:block">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <a
                          href={child.href}
                          className="block px-4 py-2.5 text-sm transition-colors hover:bg-primary-foreground/10 hover:text-accent"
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
        {mobileOpen && (
          <div className="lg:hidden border-t border-primary-foreground/10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-6 py-3 text-sm font-semibold border-b border-primary-foreground/5 hover:bg-primary-foreground/10"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
