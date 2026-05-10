import { motion } from 'motion/react';

interface ChinuProps {
  expression: 'happy' | 'thinking' | 'excited' | 'oops';
}

export default function Chinu({ expression }: ChinuProps) {
  return (
    <motion.div 
      className="relative w-32 h-32"
      animate={{ 
        y: expression === 'excited' ? [0, -10, 0] : 0,
        rotate: expression === 'thinking' ? [0, 5, -5, 0] : 0
      }}
      transition={{ 
        repeat: expression === 'excited' ? Infinity : 0, 
        duration: 0.5 
      }}
    >
      {/* Background Circle */}
      <div className="absolute inset-0 bg-primary/20 rounded-full border-4 border-white shadow-xl overflow-hidden active:scale-95 transition-transform cursor-pointer">
        <img 
          src="/avatar.png" 
          alt="Chinu Avatar" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // If image is missing, show the CSS-based avatar fallback
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            const fallback = target.nextElementSibling as HTMLElement;
            if (fallback) fallback.style.display = 'block';
          }}
        />
        
        {/* Fallback CSS Avatar (hidden if image loads) */}
        <div className="hidden absolute inset-0 w-full h-full">
          <div className="absolute inset-2 bg-[#FFF0F3] rounded-full overflow-hidden border-2 border-white">
            <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-app-text/80 rounded-full" />
            <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-app-text/80 rounded-full" />
            <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2">
              {expression === 'happy' && <div className="w-8 h-4 border-b-4 border-app-text/80 rounded-full" />}
              {expression === 'excited' && <div className="w-8 h-8 bg-accent rounded-full border-4 border-white shadow-sm" />}
              {expression === 'thinking' && <div className="w-6 h-1 bg-app-text/80 rounded-full" />}
              {expression === 'oops' && <div className="w-4 h-4 rounded-full border-2 border-app-text/80" />}
            </div>
            <div className="absolute top-1/2 left-4 w-5 h-2 bg-pink-300/40 rounded-full blur-[2px]" />
            <div className="absolute top-1/2 right-4 w-5 h-2 bg-pink-300/40 rounded-full blur-[2px]" />
          </div>
        </div>
      </div>
      
      {/* Hair Details (Pigtails - kept as overlay decorations to keep the character silhouette consistent) */}
      <motion.div 
        className="absolute -top-2 -left-4 w-12 h-12 bg-app-text/80 rounded-full border-4 border-white z-[-1]"
        animate={{ rotate: expression === 'excited' ? [-10, 10] : 0 }}
        transition={{ repeat: Infinity, duration: 0.2, repeatType: "reverse" }}
      />
      <motion.div 
        className="absolute -top-2 -right-4 w-12 h-12 bg-app-text/80 rounded-full border-4 border-white z-[-1]"
        animate={{ rotate: expression === 'excited' ? [10, -10] : 0 }}
        transition={{ repeat: Infinity, duration: 0.2, repeatType: "reverse" }}
      />

      {/* Expression Overlays */}
      {expression === 'excited' && (
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          className="absolute -top-4 -right-4 bg-accent text-white p-2 rounded-full shadow-lg"
        >
          ✨
        </motion.div>
      )}
    </motion.div>
  );
}
