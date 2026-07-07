import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { doc, onSnapshot } from 'firebase/firestore';

export default function NewsTicker() {
  const [news, setNews] = useState<string[]>([
    "🚀 NEW: TCS NQT 2026 Preparation Track is now LIVE for SVSU Students!"
  ]);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "site_content", "announcements"), (docSnap) => {
      if (docSnap.exists()) {
        const items = docSnap.data().items || [];
        // Only show published ones
        const published = items.filter((i: any) => i.status === 'published').map((i: any) => i.text);
        if (published.length > 0) setNews(published);
      }
    });
    return () => unsub();
  }, []);

  return (
    <div className="bg-emerald-600/10 backdrop-blur-md border-y border-emerald-500/20 py-2.5 overflow-hidden sticky top-0 z-[60] w-full">
      <div className="flex whitespace-nowrap">
        <motion.div 
          initial={{ x: "0%" }}
          animate={{ x: "-50%" }}
          transition={{ 
            duration: 40, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex items-center gap-12"
        >
          {/* Duplicate for infinite effect */}
          {[...news, ...news].map((item, index) => (
            <div key={index} className="flex items-center gap-4 group">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
              <span className="text-[11px] font-black uppercase tracking-widest text-emerald-400">
                {item}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
