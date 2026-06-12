'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Skill } from '../types/Skill';

interface SkillBadgeProps {
  skill: Skill;
}

const SkillBadge = ({ skill }: SkillBadgeProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-gray-800 dark:text-gray-200">{skill.name}</span>
        <span className="text-sm text-blue-600 dark:text-blue-400">{skill.level}%</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 1, delay: 0.2 }}
          className="bg-blue-600 rounded-full h-2"
        />
      </div>
    </motion.div>
  );
};

export default SkillBadge;