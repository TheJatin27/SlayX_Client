import {
  motion,
  useReducedMotion,
} from "framer-motion";

export default function PageTransition({ children }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        reduceMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 16 }
      }
      animate={{ opacity: 1, y: 0 }}
      exit={
        reduceMotion
          ? { opacity: 1 }
          : { opacity: 0, y: -12 }
      }
      transition={{
        duration: reduceMotion ? 0 : 0.38,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="page-transition"
    >
      {children}
    </motion.div>
  );
}