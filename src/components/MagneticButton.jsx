import {
  motion,
  useReducedMotion,
} from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function MagneticButton({
  children,
  to = "/contact",
  className = "sx-btn sx-btn-primary",
}) {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const reduceMotion = useReducedMotion();

  const handleMove = (event) => {
    if (
      reduceMotion ||
      event.pointerType !== "mouse"
    ) {
      return;
    }

    const rect =
      event.currentTarget.getBoundingClientRect();

    setPosition({
      x: (event.clientX - rect.left - rect.width / 2) * 0.14,
      y: (event.clientY - rect.top - rect.height / 2) * 0.14,
    });
  };

  return (
    <motion.div
      className="sx-magnetic-wrap"
      animate={position}
      transition={{
        type: "spring",
        stiffness: 240,
        damping: 18,
        mass: 0.5,
      }}
      onPointerMove={handleMove}
      onPointerLeave={() =>
        setPosition({ x: 0, y: 0 })
      }
    >
      <Link to={to} className={className}>
        {children}
      </Link>
    </motion.div>
  );
}