import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import Sidebar from './Sidebar';

export default function MobileNavigation({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-[260px] max-w-[85vw] h-full"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="absolute top-4 right-3 z-20 p-1.5 rounded-lg bg-[#101010] border border-[#F5B51B]/35 text-[#F5B51B]"
            >
              <X className="w-4 h-4" />
            </button>
            <Sidebar collapsed={false} onNavigate={onClose} />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
