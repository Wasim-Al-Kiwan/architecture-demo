"use client";

import ImageWithFallback from "@/components/ui/ImageWithFallback";
import { motion } from "framer-motion";

interface ProjectGalleryProps {
  images: string[];
  title: string;
}

export default function ProjectGallery({ images, title }: ProjectGalleryProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
      {images.map((image, index) => (
        <motion.div
          key={`${image}-${index}`}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: index * 0.06 }}
          className={`relative overflow-hidden border border-border ${
            index === 0
              ? "md:col-span-12 aspect-[21/9]"
              : index === 1
                ? "md:col-span-7 aspect-[4/3]"
                : index === 2
                  ? "md:col-span-5 aspect-[4/3]"
                  : "md:col-span-6 aspect-[4/3]"
          }`}
        >
          <ImageWithFallback
            src={image}
            alt={`${title} — ${index + 1}`}
            fill
            className="object-cover hover:scale-[1.03] transition-transform duration-[800ms]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>
      ))}
    </div>
  );
}
