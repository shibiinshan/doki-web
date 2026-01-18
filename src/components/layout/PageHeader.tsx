import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
    title: string | React.ReactNode;
    description?: string;
    children?: React.ReactNode;
    className?: string;
}

const PageHeader = ({ title, description, children, className }: PageHeaderProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={cn("relative z-10 mb-8 sm:mb-10", className)}
        >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2">
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="text-1xl  font-semibold sm:text-2xl lg:text-3xl tracking-tight"
                    >
                        <span className="text-gradient inline-block pb-1 text-xl font-bold ">
                            {title}
                        </span>
                    </motion.h1>

                    {description && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                            className="text-sm sm:text-base text-muted-foreground font-medium max-w-2xl"
                        >
                            {description}
                        </motion.p>
                    )}
                </div>

                {children && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.3 }}
                        className="flex items-center gap-3"
                    >
                        {children}
                    </motion.div>
                )}
            </div>

            {/* Decorative immersive background element */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/5 blur-3xl rounded-full -z-10 animate-pulse-glow" />
        </motion.div>
    );
};

export { PageHeader };
