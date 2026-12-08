
import { motion } from "framer-motion";

const images = [
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400",
    position: "top-[8%] left-[8%]",
    rotate: "-12deg",
    delay: 0,
  },
  {
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400",
    position: "top-[8%] right-[8%]",
    rotate: "12deg",
    delay: 0.4,
  },
  {
    src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400",
    position: "bottom-[8%] left-[10%]",
    rotate: "10deg",
    delay: 0.8,
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400",
    position: "bottom-[8%] right-[10%]",
    rotate: "-10deg",
    delay: 0.2,
  },
];

const scrollImages = [
  "photo-1509062522246-3755977927d7",
  "photo-1524178232363-1fb2b075b655",
  "photo-1427504494785-3a9ca7044f45",
  "photo-1522202176988-66273c2fd55f",
  "photo-1503676260728-1c00da094a0b",
];

const ImageColumn = ({ reverse = false }) => {
  const list = [...scrollImages, ...scrollImages];

  return (
    <motion.div
      className="flex flex-col gap-4"
      animate={{
        y: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
      }}
      transition={{
        duration: 30,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {list.map((image, index) => (
        <motion.img
          key={index}
          src={`https://images.unsplash.com/${image}?w=350`}
          alt="Tutor Hive education gallery"
          className="w-28 h-36 md:w-32 md:h-40 object-cover rounded-2xl shadow-xl"
          whileHover={{ scale: 1.08 }}
          loading="lazy"
        />
      ))}
    </motion.div>
  );
};

const WhyChooseUs = () => {
  return (
    <section className="relative min-h-[600px] lg:min-h-[680px] px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-slate-800">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100/40 via-transparent to-indigo-100/40" />

      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(#60a5fa 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Left Scrolling Images */}
      <div className="absolute left-2 md:left-5 top-0 h-full overflow-hidden opacity-40 hidden sm:block">
        <ImageColumn />
      </div>

      {/* Right Scrolling Images */}
      <div className="absolute right-2 md:right-5 top-0 h-full overflow-hidden opacity-40 hidden sm:block">
        <ImageColumn reverse />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-[600px] lg:min-h-[680px] items-center justify-center text-center">

        <div className="max-w-2xl mx-auto">

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-blue-600 font-bold tracking-[4px] uppercase text-xs md:text-sm"
          >
            Why Choose Us
          </motion.p>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-slate-900"
          >
            Learn Better,
            <span className="block text-blue-600">
              Grow Faster With Tutor Hive.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-5 text-slate-600 text-sm md:text-base lg:text-lg leading-relaxed max-w-xl mx-auto"
          >
            We make finding the right tutor simple and stress-free.
            Connect with experienced educators, enjoy personalized
            learning, and take confident steps toward your academic success.
          </motion.p>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-7 flex flex-wrap justify-center gap-2 md:gap-3"
          >
            {[
              "Qualified Tutors",
              "Flexible Learning",
              "Personalized Guidance",
            ].map((item, index) => (
              <span
                key={index}
                className="rounded-full border border-blue-200 bg-white/80 px-3 md:px-4 py-2 text-xs md:text-sm font-medium text-blue-700 shadow-sm"
              >
                ✓ {item}
              </span>
            ))}
          </motion.div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="mt-7 rounded-full bg-blue-600 px-7 md:px-9 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition"
          >
            Discover Our Benefits →
          </motion.button>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-10 grid grid-cols-3 gap-3 md:gap-6 max-w-lg mx-auto"
          >
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-blue-600">
                Expert
              </h3>
              <p className="text-xs md:text-sm text-slate-500 mt-1">
                Experienced Tutors
              </p>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-bold text-blue-600">
                Flexible
              </h3>
              <p className="text-xs md:text-sm text-slate-500 mt-1">
                Learning Schedule
              </p>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-bold text-blue-600">
                Personal
              </h3>
              <p className="text-xs md:text-sm text-slate-500 mt-1">
                Learning Support
              </p>
            </div>
          </motion.div>

        </div>

        {/* Floating Images */}
        {images.map((image, index) => (
          <motion.div
            key={index}
            className={`absolute hidden xl:block ${image.position} z-20`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -12, 0],
              rotate: [
                image.rotate,
                `${parseInt(image.rotate) + 5}deg`,
                image.rotate,
              ],
            }}
            transition={{
              duration: 5,
              delay: image.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <motion.img
              src={image.src}
              alt="Tutor Hive learning"
              className="w-24 h-32 xl:w-28 xl:h-36 object-cover rounded-2xl border border-white/70 shadow-xl"
              whileHover={{ scale: 1.12 }}
              loading="lazy"
            />
          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default WhyChooseUs;
