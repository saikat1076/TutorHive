import { motion } from 'framer-motion';

const Loading = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <div class="flex w-80 flex-col gap-4">
  <div class="skeleton h-60 w-full"></div>
  <div class="skeleton h-20 w-98"></div>
  <div class="skeleton h-10 w-full"></div>
  <div class="skeleton h-10 w-full"></div>
</div>
            <motion.div
                className="w-80 h-90"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            />
            <motion.h2
                className="mt-6 text-white text-2xl font-semibold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
            >
                Loading, please wait...
            </motion.h2>
        </div>
    );
};

export default Loading;
