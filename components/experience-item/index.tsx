
import { motion } from "framer-motion";

type Experience = {
    company: string;
    employmentType?: string;
    location: string;
    role: string;
    period: string;
    summary?: string;
    points: string[];
    skills: string[];
};

export default function ExperienceItem({ exp, index }: { exp: Experience; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative grid gap-6 border-b border-white/10 py-12 transition-colors hover:bg-white/[0.02] md:grid-cols-[1fr_3fr] md:gap-10 md:py-20"
        >
            {/* Date and Location */}
            <div className="min-w-0">
                <p className="font-mono text-indigo-500 text-xs tracking-widest mb-2">{exp.period}</p>
                <p className="text-white/30 text-[10px] uppercase tracking-[0.2em]">{exp.location}</p>
            </div>

            {/* Role and Company */}
            <div className="min-w-0">
                <div className="mb-6 space-y-4">
                    <div>
                        <h4 className="wrap-anywhere text-2xl font-black uppercase tracking-tight transition-colors group-hover:text-indigo-400 sm:text-3xl lg:text-4xl">
                            {exp.role}
                        </h4>
                        <p className="text-xl text-white/70 font-medium mt-2">
                            {exp.company}
                            {exp.employmentType && <span className="text-base text-white/55"> · {exp.employmentType}</span>}
                        </p>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                            <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] font-bold uppercase tracking-tighter">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {exp.summary && <p className="mb-5 max-w-3xl text-sm leading-relaxed text-white/75 md:text-base">{exp.summary}</p>}

                {/* Bullet Points */}
                <ul className="space-y-4 max-w-3xl">
                    {exp.points.map((point) => (
                        <li key={point} className="flex gap-4 text-white/65 text-sm md:text-base leading-relaxed group-hover:text-white/80 transition-colors">
                            <span className="text-indigo-600 font-bold mt-1">/</span>
                            {point}
                        </li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
}
