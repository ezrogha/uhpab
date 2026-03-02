import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Management from "./pages/Management";
import Programs from "./pages/Programs";
import AssessmentCentres from "./pages/AssessmentCentres";
import Contact from "./pages/Contact";
import Guidelines from "./pages/Guidelines";
import Examinations from "./pages/Examinations";
import Timetables from "./pages/Timetables";
import Results from "./pages/Results";
import Forms from "./pages/Forms";
import Opportunities from "./pages/Opportunities";
import Publications from "./pages/Publications";
import ExaminedCourses from "./pages/ExaminedCourses";
import Circulars from "./pages/Circulars";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/management" element={<Management />} />
          
          <Route path="/programs" element={<Programs />} />
          <Route path="/assessment-centres" element={<AssessmentCentres />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/guidelines" element={<Guidelines />} />
          <Route path="/examinations" element={<Examinations />} />
          <Route path="/timetables" element={<Timetables />} />
          <Route path="/results" element={<Results />} />
          <Route path="/forms" element={<Forms />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/examined-courses" element={<ExaminedCourses />} />
          <Route path="/circulars" element={<Circulars />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
