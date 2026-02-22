import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, X, ChevronLeft, ChevronRight, Play } from "lucide-react";

type MediaItem = {
  src: string;
  caption: string;
  type: "image" | "video";
};

const galleryMedia: MediaItem[] = [
  { src: "/naturesnest/gallery/gallery-1.jpg", caption: "Our happy moments", type: "image" },
  { src: "/naturesnest/gallery/gallery-2.mp4", caption: "Learning through play", type: "video" },
  { src: "/naturesnest/gallery/gallery-3.mp4", caption: "Fun activities", type: "video" },
  { src: "/naturesnest/gallery/gallery-4.mp4", caption: "Creative time", type: "video" },
  { src: "/naturesnest/gallery/gallery-5.mp4", caption: "Together we grow", type: "video" },
  { src: "/naturesnest/gallery/gallery-6.jpeg", caption: "Joyful learning", type: "image" },
  { src: "/naturesnest/gallery/gallery-7.jpeg", caption: "Exploring nature", type: "image" },
  { src: "/naturesnest/gallery/gallery-8.jpeg", caption: "Little achievers", type: "image" },
  { src: "/naturesnest/gallery/gallery-9.mp4", caption: "Art & creativity", type: "video" },
  { src: "/naturesnest/gallery/gallery-10.mp4", caption: "Outdoor adventures", type: "video" },
  { src: "/naturesnest/gallery/gallery-11.mp4", caption: "Story time", type: "video" },
  { src: "/naturesnest/gallery/gallery-12.mp4", caption: "Dance & movement", type: "video" },
];

const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const nextMedia = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % galleryMedia.length);
    }
  };

  const prevMedia = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(
        selectedIndex === 0 ? galleryMedia.length - 1 : selectedIndex - 1
      );
    }
  };

  return (
    <section id="gallery" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.6 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#138044]/20 to-[#73421c]/20 backdrop-blur-sm border border-[#138044]/10 mb-6"
          >
            <Camera className="w-8 h-8 text-[#1aa356]" />
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#2D2D2A] via-[#138044] to-[#73421c] bg-clip-text text-transparent">
              Our Gallery
            </span>
          </h2>
          <p className="text-[#5A554E] text-lg max-w-2xl mx-auto">
            Take a peek into the joyful moments at Nature's Nest Kids Preschool
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryMedia.map((media, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-video cursor-pointer group"
              onClick={() => openLightbox(index)}
            >
              {/* Glass Card */}
              <div className="absolute inset-0 rounded-2xl bg-white/80 backdrop-blur-sm border border-[#138044]/10 overflow-hidden shadow-sm">
                {media.type === "image" ? (
                  <img
                    src={media.src}
                    alt={media.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <>
                    <video
                      src={media.src}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      muted
                      playsInline
                      preload="metadata"
                    />
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                      </div>
                    </div>
                  </>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-sm font-medium">
                      {media.caption}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors z-10"
              onClick={closeLightbox}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation */}
            {galleryMedia.length > 1 && (
              <>
                <button
                  className="absolute left-6 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevMedia();
                  }}
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  className="absolute right-6 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextMedia();
                  }}
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Media Content */}
            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="max-w-5xl max-h-[80vh] p-4"
              onClick={(e) => e.stopPropagation()}
            >
              {galleryMedia[selectedIndex].type === "image" ? (
                <img
                  src={galleryMedia[selectedIndex].src}
                  alt={galleryMedia[selectedIndex].caption}
                  className="max-w-full max-h-[70vh] object-contain rounded-2xl"
                />
              ) : (
                <video
                  src={galleryMedia[selectedIndex].src}
                  className="max-w-full max-h-[70vh] object-contain rounded-2xl"
                  controls
                  autoPlay
                  playsInline
                />
              )}
              <p className="text-white text-center mt-4 text-lg">
                {galleryMedia[selectedIndex].caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
