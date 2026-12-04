import React, { useEffect, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import * as Icons from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {FaBookOpen } from 'react-icons/fa';

const CategoryCard = () => {
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();
    
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('https://tutor-hive-sever.vercel.app/category');
                const data = await response.json();
                setCategories(data);
            } catch (error) {
                console.error("Error fetching categories:", error);
            } finally {
                setIsLoading(false);
            }
        };
        
        fetchCategories();
    }, []);

const CategoryCount = ({ title }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        fetch(`http://localhost:5000/tutors/category/${title}`)
            .then(res => res.json())
            .then(data => setCount(data.length))
            .catch(error => console.log(error));
    }, [title]);

    return <span>{count} Tutors</span>;
};

    const handleCategoryClick = (category) => {
        navigate(`/find-tutors/${category.title}`);
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5
            }
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[200px]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
            </div>
        );
    }

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gradient-to-br from-blue-50 via-white to-indigo-50">

        <div className="text-center mb-12">
            <span className="text-sm font-semibold text-blue-500 uppercase tracking-wider">
                Find Your Learning Path
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3">
                Explore Our Tutoring Categories
            </h2>

            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
                Choose your favorite subject and connect with expert tutors
                who can help you achieve your learning goals.
            </p>
        </div>

        <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {categories.map((category) => {

                return (
                    <motion.div
                        key={category._id}
                        variants={itemVariants}
                        whileHover={{ y: -6 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleCategoryClick(category)}
                        className="group bg-white rounded-2xl border border-blue-100 p-6 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all duration-300 cursor-pointer"
                    >
                        {/* Icon and Arrow */}
                        <div className="flex items-center justify-between mb-6">

                            <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                                <FaBookOpen
                                    size={25}
                                    className="text-blue-600"
                                />
                            </div>

                            <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                                <FaArrowRight
                                    size={14}
                                    className="text-gray-400 group-hover:text-white transition-colors"
                                />
                            </div>
                        </div>

                        {/* Category Title */}
                        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                            {category.title}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-gray-500 leading-relaxed min-h-[48px]">
                            {category.description ||
                                'Learn from experienced tutors and improve your skills.'}
                        </p>

                        {/* Bottom Section */}
                        <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">

                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                <CategoryCount title={category.title} />
                            </div>

                            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
                                Explore
                            </span>

                        </div>
                    </motion.div>
                );
            })}
        </motion.div>
    </div>
);

};

export default CategoryCard;