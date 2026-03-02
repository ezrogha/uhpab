import { motion } from "framer-motion";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

const ES_IMAGE = "https://res.cloudinary.com/dtk0zusjw/image/upload/v1772471208/uhpab/ES_PASSPORT_PHOTO_jkhkm5.jpg";

const ExecutiveSecretarySection = () => {
  const [open, setOpen] = useState(false);

  return (
    <section className="py-16 bg-secondary/5">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-heading text-center mb-2">
            Executive Secretary's Message
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-10 rounded-full" />

          <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-start">
            {/* Photo */}
            <div className="w-full md:w-72 shrink-0">
              <div className="rounded-lg overflow-hidden shadow-lg border-4 border-primary/20">
                <img
                  src={ES_IMAGE}
                  alt="Mrs. Helen M. Kataratambi – Executive Secretary, UHPAB"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="mt-3 text-center font-heading font-semibold text-foreground">
                Mrs. Helen M. Kataratambi
              </p>
              <p className="text-center text-sm text-muted-foreground">
                Executive Secretary, UHPAB
              </p>
            </div>

            {/* Preview */}
            <div className="flex-1">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Welcome to the official website of the Uganda Health Professions Assessment Board (UHPAB).
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Established under the TVET Act, 2025 and operationalized by Statutory Instrument
                No. 25 of 2025, UHPAB was created to provide a unified, credible, and competency-based
                assessment and certification system for health professionals trained under the
                Technical and Vocational Education and Training (TVET) framework.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our mandate is anchored in the belief that a skilled and certified health workforce is
                critical to achieving Uganda's health and development goals…
              </p>
              <Button
                onClick={() => setOpen(true)}
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold"
              >
                Read Full Message →
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full Message Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] p-0">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="font-heading text-2xl text-heading">
              Executive Secretary's Message
            </DialogTitle>
            <DialogDescription className="sr-only">
              Full message from Mrs. Helen M. Kataratambi
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="px-6 pb-6 max-h-[65vh]">
            <div className="flex items-center gap-4 mb-6 pt-2">
              <img
                src={ES_IMAGE}
                alt="Mrs. Helen M. Kataratambi"
                className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
              />
              <div>
                <p className="font-heading font-semibold text-foreground">Mrs. Helen M. Kataratambi</p>
                <p className="text-sm text-muted-foreground">Executive Secretary, UHPAB</p>
              </div>
            </div>

            <div className="space-y-4 text-muted-foreground leading-relaxed text-[0.95rem]">
              <p>
                Welcome to the official website of the Uganda Health Professions Assessment Board (UHPAB).
              </p>
              <p>
                Established under the TVET Act, 2025 and operationalized by Statutory Instrument
                No. 25 of 2025, UHPAB was created to provide a unified, credible, and competency-based
                assessment and certification system for health professionals trained under the
                Technical and Vocational Education and Training (TVET) framework.
              </p>
              <p>
                Our mandate is anchored in the belief that a skilled and certified health workforce is
                critical to achieving Uganda's health and development goals. Through transparent
                assessments, stakeholder engagement, and continuous quality improvement, we
                ensure that the health professionals entering practice are well-prepared, ethical, and
                competent.
              </p>
              <p>
                As Executive Secretary, I reaffirm our commitment to uphold the highest standards of
                professionalism, integrity, and service delivery. We invite all stakeholders—institutions,
                trainees, regulators, and partners—to join us in building a robust, responsive, and
                future-ready health assessment system.
              </p>
              <p className="font-semibold text-foreground">Thank you for visiting UHPAB.</p>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ExecutiveSecretarySection;
