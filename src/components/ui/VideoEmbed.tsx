'use client';

import { motion } from 'framer-motion';

interface VideoEmbedProps {
  videoId: string;
  caption?: string;
  /** phone：直式手機錄影，搭配 aspectRatio 使用 */
  width?: 'content' | 'wide' | 'bleed' | 'phone';
  aspectRatio?: string;
  padded?: boolean;
  /** 圖說顏色，預設為次要灰；需要強調時可傳 accent */
  captionTone?: 'muted' | 'accent';
}

const maxWidths = {
  content: 'max-w-[800px]',
  wide: 'max-w-[1200px]',
  bleed: 'max-w-[1440px]',
  phone: 'max-w-[320px]',
};

export default function VideoEmbed({
  videoId,
  caption,
  width = 'wide',
  aspectRatio = '16/9',
  padded = true,
  captionTone = 'muted',
}: VideoEmbedProps) {
  const src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&vq=hd1080`;

  return (
    <motion.div
      className={`mx-auto w-full ${padded ? 'px-6 md:px-12' : ''} ${maxWidths[width]}`}
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative w-full rounded-2xl overflow-hidden border border-border bg-bg-secondary" style={{ aspectRatio }}>
        <iframe
          src={src}
          width="100%"
          height="100%"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen={false}
          loading="lazy"
          title={caption || 'Video'}
          className="absolute inset-0 w-full h-full"
        />
      </div>
      {caption && (
        <p
          className={`text-[14px] text-center text-balance mt-3 ${
            captionTone === 'accent' ? 'text-accent font-medium' : 'text-text-muted'
          }`}
        >
          {caption}
        </p>
      )}
    </motion.div>
  );
}
