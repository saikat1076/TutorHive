
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaPlay, FaGraduationCap } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Banner = () => {
  const navigate=useNavigate();
  const handlePageClick=()=>{
    navigate(`/find-tutors`);
  };
  const text =
    "Provides you with the latest online learning system and material that help your knowledge growing.";

  const [typing, setTyping] = useState("");

  useEffect(() => {
    const timers = [];

    for (let i = 0; i < text.length; i++) {
      const timer = setTimeout(() => {
        setTyping(text.slice(0, i + 1));
      }, i * 50);

      timers.push(timer);
    }

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 md:py-16 px-4 overflow-hidden">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12">

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <FaGraduationCap />
            Welcome to Online Learning
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Getting Quality Education Is Now More{" "}
            <span className="text-blue-600">Easy</span>
          </h1>

          <p className="text-gray-600 text-base md:text-lg mt-6 leading-8 min-h-24">
            {typing}
            <span className="inline-block w-[2px] h-5 bg-blue-600 ml-1 animate-pulse" />
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">

            <button className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-xl font-semibold shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1">
              Get Started
              <FaArrowRight />
            </button>

            <button onClick={()=>{handlePageClick()}} className="flex items-center gap-3 border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-7 py-4 rounded-xl font-semibold transition duration-300">
              <FaPlay className="text-sm" />
              Free Trial
            </button>

          </div>

          <div className="flex justify-center md:justify-start gap-8 mt-12">

            <div>
              <h3 className="text-2xl font-bold text-gray-900">10K+</h3>
              <p className="text-gray-500 text-sm">Students</p>
            </div>

            <div className="border-l border-gray-300 pl-8">
              <h3 className="text-2xl font-bold text-gray-900">500+</h3>
              <p className="text-gray-500 text-sm">Courses</p>
            </div>

            <div className="border-l border-gray-300 pl-8">
              <h3 className="text-2xl font-bold text-gray-900">50+</h3>
              <p className="text-gray-500 text-sm">Instructors</p>
            </div>

          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative flex justify-center items-center"
        >

          <div className="absolute w-72 h-82 md:w-[450px] md:h-[450px] bg-blue-200 rounded-full blur-3xl opacity-40" />

          <motion.img
            src="https://irp.cdn-website.com/0e0c7c22/dms3rep/multi/opt/2-800f91ce-1920w.png"
            alt="Online Education Student"
            className="relative z-10 w-full max-w-xl object-contain drop-shadow-xl"
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="absolute bottom-5 left-0 md:left-2 z-20 bg-white shadow-xl rounded-2xl p-4"
          >
            <div className="flex items-center gap-3">
              <div className="bg-green-100 text-green-600 p-3 rounded-xl">
                <FaGraduationCap size={22} />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">Learn Anywhere</h4>
                <p className="text-xs text-gray-500">Build your future</p>
              </div>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};

export default Banner;
