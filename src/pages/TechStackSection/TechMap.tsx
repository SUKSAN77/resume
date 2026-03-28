import { motion } from "motion/react";

interface TechMapProps {
  category: string;
  techs: { name: string; color: string }[];
  categoryIndex: number;
}

const TechMap = ({ category, techs, categoryIndex }: TechMapProps) => {
  return (
    <div>
      <h3 className="text-lg sm:text-xl font-semibold text-slate-300 mb-5 sm:mb-6 flex items-center gap-3">
        <span className="w-2 h-2 bg-blue-400 rounded-full" />
        {category}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {techs.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: categoryIndex * 0.1 + index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            className="relative group cursor-pointer"
          >
            <div
              className="absolute inset-0 bg-linear-to-r opacity-0 group-hover:opacity-100 transition-opacity blur-xl -z-10"
              style={{
                backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
              }}
            />
            <div className="p-4 sm:p-6 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:border-blue-400/50 transition-all min-h-22 sm:min-h-28 flex items-center justify-center">
              <div className="flex flex-col items-center gap-2 sm:gap-3 text-center">
                <div
                  className={`text-sm sm:text-lg font-semibold bg-linear-to-r ${tech.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform inline-block`}
                >
                  {tech.name}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TechMap;
