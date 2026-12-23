import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

interface ProjectImageProps {
  src: string;
  alt: string;
}

export const ProjectImage: React.FC<ProjectImageProps> = ({ src, alt }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isResponsiveProjectImg = /^\/images\/projects\/\d+\.webp$/.test(src);
  const basePath = isResponsiveProjectImg ? src.replace(/\.webp$/, '') : '';
  const sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 600px';

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-[#060A14]"
      style={{ perspective: 1200 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {isResponsiveProjectImg ? (
        <picture>
          <source
            type="image/avif"
            srcSet={`${basePath}-480.avif 480w, ${basePath}-768.avif 768w, ${basePath}-1200.avif 1200w`}
            sizes={sizes}
          />
          <source
            type="image/webp"
            srcSet={`${basePath}-480.webp 480w, ${basePath}-768.webp 768w, ${basePath}-1200.webp 1200w`}
            sizes={sizes}
          />
          <motion.img
            src={`${basePath}-768.webp`}
            alt={alt}
            loading="lazy"
            decoding="async"
            style={{
              rotateX,
              rotateY,
            }}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        </picture>
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={{
            rotateX,
            rotateY,
          }}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      )}
    </div>
  );
};
