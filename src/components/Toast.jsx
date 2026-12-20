import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

export default function Toast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-6 left-1/2 z-[1100] flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card-solid)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] shadow-2xl"
        >
          {toast.type === 'success' && <CheckCircle2 className="h-4 w-4 text-[var(--success)]" aria-hidden="true" />}
          {toast.type === 'error' && <AlertCircle className="h-4 w-4 text-rose-400" aria-hidden="true" />}
          {toast.type === 'info' && <Info className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />}
          <span>{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
