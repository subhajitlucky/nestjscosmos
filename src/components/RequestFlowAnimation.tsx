import { motion } from 'framer-motion';

const RequestFlowAnimation = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="absolute inset-0 bg-primary/20 rounded-full blur-[60px] animate-pulse" />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 4,
          ease: "linear",
          repeat: Infinity,
        }}
        className="w-32 h-32 border-4 border-primary rounded-full border-dashed"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 4,
          ease: "linear",
          repeat: Infinity,
        }}
        className="absolute w-24 h-24 border-4 border-secondary rounded-full border-dashed"
      />
    </div>
  );
};

export default RequestFlowAnimation;
