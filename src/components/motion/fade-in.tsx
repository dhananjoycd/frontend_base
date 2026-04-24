"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

export function FadeIn({
  children,
  ...props
}: Readonly<HTMLMotionProps<"div">>): React.JSX.Element {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
