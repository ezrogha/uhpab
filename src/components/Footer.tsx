import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer>
      {/* Main Footer */}
      <div className="bg-footer text-footer-foreground py-12">
        <div className="container grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h3 className="font-heading font-bold text-lg text-primary-foreground mb-4">Head Office</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                <div>
                  <a href="mailto:info@uhpab.go.ug" className="hover:text-accent transition-colors block">info@uhpab.go.ug</a>
                  <a href="mailto:uhpab2025@gmail.com" className="hover:text-accent transition-colors block">uhpab2025@gmail.com</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                <a href="tel:+256393000638" className="hover:text-accent transition-colors">256-(0)393000638</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                <span>Plot 157 Ssebowa Road, Kiwatule,<br />Nakawa division,<br />P.O. Box 236 Ntinda, Kampala (Uganda).</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-lg text-primary-foreground mb-4">Branch Office</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                <span>Plot 920, Kisosonkole Road,<br />Kyambogo, Nakawa division,<br />Kampala – Uganda</span>
              </li>
            </ul>
            <p className="text-xs text-footer-foreground/60 mt-3">For Allied Health Professionals</p>
          </div>

          <div>
            <h3 className="font-heading font-bold text-lg text-primary-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "About Us", href: "/about" },
                { label: "Programs & Fees", href: "/programs" },
                { label: "Assessment Centres", href: "/assessment-centres" },
                { label: "Management", href: "/management" },
                { label: "Examinations", href: "/examinations" },
                { label: "Guidelines", href: "/guidelines" },
                { label: "Opportunities", href: "/opportunities" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-accent transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-lg text-primary-foreground mb-4">Downloads</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Timetables", href: "/timetables" },
                { label: "Forms", href: "/forms" },
                { label: "Circulars", href: "/circulars" },
                { label: "Publications", href: "/publications" },
                { label: "Examined Courses", href: "/examined-courses" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-accent transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-secondary py-4 text-center">
        <p className="text-secondary-foreground text-sm">
          2026 © Uganda Health Professions Assessment Board (UHPAB). All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
