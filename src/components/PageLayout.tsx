import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

interface PageLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

const PageLayout = ({ children, title, subtitle }: PageLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <Header />
      <main className="flex-1">
        {/* Page Banner */}
        <section className="bg-secondary py-14 md:py-20">
          <div className="container text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-heading font-bold text-secondary-foreground"
            >
              {title}
            </motion.h1>
            {subtitle && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-3 text-secondary-foreground/70 max-w-2xl mx-auto"
              >
                {subtitle}
              </motion.p>
            )}
            <div className="w-16 h-1 bg-accent mx-auto rounded-full mt-5" />
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default PageLayout;
