import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface ScrollFadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  as?: React.ElementType;
}

const ScrollFadeIn: React.FC<ScrollFadeInProps> = ({
  children,
  className = "",
  delay = 0,
  duration = 0.7,
  y = 40,
  as: Component = "div",
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Component className={className}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration, delay, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </Component>
  );
};

export default ScrollFadeIn;
