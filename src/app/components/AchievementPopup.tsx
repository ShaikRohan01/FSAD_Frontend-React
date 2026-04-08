import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Trophy, Sparkles } from "lucide-react";

interface Achievement {
  id: number;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
}

interface AchievementPopupProps {
  achievement: Achievement;
  onClose: () => void;
}

export function AchievementPopup({ achievement, onClose }: AchievementPopupProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -100, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -100, scale: 0.8 }}
      className="fixed top-24 left-1/2 -translate-x-1/2 z-[100]"
    >
      <div className="relative">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl blur-xl opacity-50" />
        
        {/* Card */}
        <motion.div
          initial={{ rotate: -5 }}
          animate={{ rotate: [0, 2, -2, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
          className="relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 shadow-2xl border-2 border-amber-400 min-w-[320px]"
        >
          {/* Sparkles */}
          <div className="absolute -top-2 -right-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-6 h-6 text-amber-400 fill-amber-400" />
            </motion.div>
          </div>

          {/* Content */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            
            <div className="flex-1">
              <motion.h3
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg font-bold text-gray-900 mb-1"
              >
                Achievement Unlocked!
              </motion.h3>
              
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 mb-2"
              >
                <span className="text-3xl">{achievement.icon}</span>
                <span className="text-xl font-bold text-amber-700">{achievement.name}</span>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-sm text-gray-600"
              >
                {achievement.description}
              </motion.p>
            </div>
          </div>

          {/* Progress Bar */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 4, ease: "linear" }}
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-b-2xl origin-left"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
