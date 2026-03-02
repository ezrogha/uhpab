import { motion } from "framer-motion";
import galleryGroup from "@/assets/gallery-group.jpg";
import gallerySpeaker from "@/assets/gallery-speaker.jpg";
import galleryWorkshop from "@/assets/gallery-workshop.jpg";
import galleryOfficials from "@/assets/gallery-officials.jpg";
import galleryStudents from "@/assets/gallery-students.jpg";

const images = [
  { src: galleryGroup, alt: "UHPAB Board Members Group Photo" },
  { src: gallerySpeaker, alt: "Keynote Speaker at UHPAB Conference" },
  { src: galleryWorkshop, alt: "Professional Workshop Session" },
  { src: galleryOfficials, alt: "UHPAB Officials" },
  { src: galleryStudents, alt: "Health Professional Trainees" },
];

const GallerySection = () => {
  return (
    <section className="py-16 bg-muted">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-heading font-bold text-heading mb-2">Gallery</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`group rounded-lg overflow-hidden shadow-md border border-border cursor-pointer ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden h-full">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
