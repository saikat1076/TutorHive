import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
    FaStar,
    FaBookOpen,
    FaMoneyBillWave,
    FaGraduationCap,
    FaCheckCircle,
    FaCalendarCheck,
    FaRegStar,
    FaQuoteRight,
    FaArrowRight
} from "react-icons/fa";
import { motion } from "framer-motion";

import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";
import Loading from "./Loading";
import { FaUser } from "react-icons/fa6";


function TutorDetails() {
    const { user } = useContext(AuthContext);
    const { id } = useParams();
    const [tutor, setTutor] = useState(null);
    const [reviews,setReviews]=useState([]);

    useEffect(() => {
        fetch(`http://localhost:5000/tutors/${id}`)
            .then((response) => response.json())
            .then((data) => setTutor(data))
            .catch((error) => console.error("Error fetching tutor data:", error));
    }, [id]);
useEffect(() => {
    if (!tutor?.email) return;

    fetch(`http://localhost:5000/reviews/tutor/${tutor.email}`)
        .then(res => res.json())
        .then(data => setReviews(data))
        .catch(error =>
            console.error("Error fetching review data:", error)
        );

}, [tutor?.email]);

    const handleBook = async () => {
        const bookedTutor = {
            tutorId: tutor._id,
            image: tutor.Image,
            language: tutor.category,
            price: tutor.price,
            name: tutor.lecturer.userName,
            tutorEmail: tutor.email,
            email: user.email,
            review: tutor.review,
        };

        try {
            const response = await fetch("https://tutor-hive-sever.vercel.app/book-tutors", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(bookedTutor),
            });

            const data = await response.json();
            if (data.insertedId) {
                Swal.fire("Success", "Tutor booked successfully!", "success");
            }
        } catch (error) {
            Swal.fire("Error", "Failed to book tutor.", "error");
        }
    };

    if (!tutor) return <Loading />;

    return (
        <section className="min-h-screen py-10 px-4 sm:px-6 lg:px-16 bg-gradient-to-br from-indigo-100 to-white">
                <div className="relative h-44 md:h-56 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-3xl mb-2 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-20"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80')",
                    }}
                />
                <div className="absolute -bottom-12 left-6 md:left-10 flex items-end gap-5">
                    <img
                        src={tutor.lecturer.photo}
                        alt={tutor.lecturer.userName}
                        className="w-28 h-28 md:w-32 md:h-32 rounded-2xl border-4 border-white shadow-xl object-cover"
                    />
                </div>
                <div className="absolute bottom-4 right-6 hidden md:flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1.5 rounded-full text-white text-xs">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    Available for Booking
                </div>
            </div>
{/* Content */}
<div className="p-6 md:p-10">

    {/* Main Details + Booking */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* Left Content */}
        <div className="lg:col-span-2">

            {/* Profile */}
            <div className="flex items-center gap-5 mb-8">

                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        {tutor.lecturer.userName}
                    </h2>
                    <p className="text-gray-500">
                        Experienced Online Instructor
                    </p>
                    <div className="flex items-center gap-2 text-green-600 text-sm mt-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        Available for Booking
                    </div>
                </div>
            </div>

            {/* About */}
            <div className="mb-9">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    About This Course
                </h3>
                <p className="text-gray-600 leading-8 text-justify">
                    {tutor.description}
                </p>
            </div>

            {/* Course Information */}
            <div className="mb-9">
                <h3 className="text-2xl font-bold text-gray-800 mb-5">
                    Course Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div className="bg-indigo-50 p-5 rounded-2xl flex items-center gap-4">
                        <div className="bg-indigo-600 text-white p-3 rounded-xl">
                            <FaBookOpen size={22} />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm">Subject</p>
                            <h4 className="font-bold text-gray-800">
                                {tutor.category}
                            </h4>
                        </div>
                    </div>

                    <div className="bg-purple-50 p-5 rounded-2xl flex items-center gap-4">
                        <div className="bg-purple-600 text-white p-3 rounded-xl">
                            <FaMoneyBillWave size={22} />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm">Course Price</p>
                            <h4 className="font-bold text-gray-800">
                                BDT {tutor.price}
                            </h4>
                        </div>
                    </div>

                    <div className="bg-yellow-50 p-5 rounded-2xl flex items-center gap-4">
                        <div className="bg-yellow-500 text-white p-3 rounded-xl">
                            <FaStar size={22} />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm">Student Reviews</p>
                            <h4 className="font-bold text-gray-800">
                                {reviews.length} Reviews
                            </h4>
                        </div>
                    </div>

                    <div className="bg-green-50 p-5 rounded-2xl flex items-center gap-4">
                        <div className="bg-green-600 text-white p-3 rounded-xl">
                            <FaGraduationCap size={22} />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm">Learning Mode</p>
                            <h4 className="font-bold text-gray-800">
                                Online Learning
                            </h4>
                        </div>
                    </div>

                </div>
            </div>

            {/* Why Choose */}
            <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-5">
                    Why Choose This Tutor?
                </h3>

                <div className="space-y-4 text-gray-600">
                    {[
                        "Personalized learning experience",
                        "Flexible learning opportunities",
                        "Expert guidance and support",
                        "Student-focused teaching approach"
                    ].map((item, index) => (
                        <p key={index} className="flex items-center gap-3">
                            <FaCheckCircle className="text-green-500 text-xl" />
                            {item}
                        </p>
                    ))}
                </div>
            </div>

        </div>

        {/* Right Booking Card */}
        <div>
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-7 text-white shadow-xl sticky top-10">

                <p className="text-indigo-100 font-medium">
                    Course Enrollment
                </p>

                <h2 className="text-4xl font-extrabold mt-3 mb-2">
                    ৳{tutor.price}
                </h2>

                <p className="text-indigo-100 text-sm mb-7">
                    Get started with your learning journey
                </p>

                <div className="border-t border-white/20 pt-6 space-y-5">

                    <div className="flex justify-between">
                        <span className="text-indigo-100">Subject</span>
                        <span className="font-semibold">{tutor.category}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-indigo-100">Reviews</span>
                        <span className="font-semibold">{tutor.review}</span>
                    </div>

                    <div className="flex justify-between gap-2">
                        <span className="text-indigo-100">Instructor</span>
                        <span className="font-semibold text-right">
                            {tutor.lecturer.userName}
                        </span>
                    </div>

                </div>

                <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={handleBook}
                    className="w-full mt-8 bg-white text-indigo-700 font-bold py-4 rounded-xl shadow-lg hover:bg-indigo-50 transition duration-300 flex items-center justify-center gap-3"
                >
                    <FaCalendarCheck />
                    Book This Tutor
                </motion.button>

                <p className="text-center text-indigo-100 text-xs mt-5">
                    Start learning and achieve your goals!
                </p>

            </div>
        </div>

    </div>

    {/* Student Reviews - Full Width */}
    <div className="mt-16 border-t border-gray-200 pt-10">

        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">

            <div>
                <h2 className="text-3xl font-bold text-gray-800">
                    Student Reviews
                </h2>
                <p className="text-gray-500 mt-2">
                    See what students say about this tutor.
                </p>
            </div>

            <div className="flex items-center gap-3 bg-yellow-50 px-5 py-3 rounded-xl">
                <FaStar className="text-yellow-500 text-3xl" />
                <div>
                    <h3 className="text-2xl font-bold text-gray-800">
                        5.0/5
                    </h3>
                    <p className="text-xs text-gray-500">
                        {reviews.length} Reviews
                    </p>
                </div>
            </div>

        </div>

        {/* Review Cards */}
        
{/* Reviews Section */}
<section className="py-16 px-4 md:px-8 bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
    <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
        >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold mb-4">
                <FaStar className="text-yellow-500" />
                Student Feedback
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-800">
                What Our Students{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                    Say
                </span>
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto leading-7">
                Discover genuine experiences and feedback from students
                who have transformed their learning journey with our tutors.
            </p>

            <div className="w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto mt-6"></div>
        </motion.div>

        {/* Review Summary */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 bg-white rounded-2xl p-6 shadow-sm border border-indigo-100 mb-8">
            <div>
                <h3 className="text-xl font-bold text-gray-800">
                    Student Reviews
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                    Real feedback from our learning community.
                </p>
            </div>

            <div className="flex items-center gap-3 bg-indigo-50 px-5 py-3 rounded-xl">
                <FaRegStar className="text-3xl text-yellow-500" />
                <div>
                    <p className="text-2xl font-extrabold text-indigo-700">
                        {reviews.length}
                    </p>
                    <p className="text-xs text-gray-500">
                        Total Reviews
                    </p>
                </div>
            </div>
        </div>

        {/* Review Cards */}
        {reviews.length === 0 ? (
            <div className="text-center bg-white rounded-2xl p-12 shadow-sm">
                <FaRegStar className="text-5xl text-indigo-200 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800">
                    No Reviews Yet
                </h3>
                <p className="text-gray-500 mt-2">
                    Be the first to share your learning experience!
                </p>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reviews.map((review, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.5,
                            delay: index * 0.1
                        }}
                        className="group relative bg-white border border-gray-100 p-6 md:p-7 rounded-2xl shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                        {/* Decorative Accent */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition duration-300"></div>

                        {/* User Info */}
                        <div className="flex items-center gap-4 mb-5">
                         <div className="relative shrink-0">
    <div className="w-14 h-14 rounded-full bg-indigo-100 border-2 border-indigo-200 flex items-center justify-center text-indigo-600">
        <FaUser className="text-2xl" />
    </div>

    <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
</div>

                            <div className="flex-1 min-w-0">
                                <h4 className="font-bold text-gray-800 text-base truncate">
                                    {review.email}
                                </h4>
                                <p className="text-xs text-gray-400 mt-1">
                                    {review.date}
                                </p>
                            </div>

                            <span className="flex items-center gap-1.5 text-green-600 text-xs font-semibold bg-green-50 px-3 py-2 rounded-full shrink-0">
                                <FaCheckCircle />
                                Verified
                            </span>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar
                                        key={i}
                                        className={`text-base ${
                                            i < review.rating
                                                ? "text-yellow-400"
                                                : "text-gray-200"
                                        }`}
                                    />
                                ))}
                            </div>

                            <span className="text-sm font-bold text-indigo-600">
                                {review.rating}/5
                            </span>
                        </div>

                        {/* Review Text */}
                        <div className="relative bg-gray-50 rounded-xl p-4 group-hover:bg-indigo-50/50 transition duration-300">
                            <p className="text-gray-600 text-sm leading-7">
                                {review.review}
                            </p>
                        </div>

                        {/* Bottom */}
                        <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                            <span className="text-xs text-gray-400 flex items-center gap-2">
                                <FaCheckCircle className="text-green-500" />
                                Genuine Student Experience
                            </span>
                            <FaQuoteRight className="text-indigo-200 text-xl" />
                        </div>
                    </motion.div>
                ))}
            </div>
        )}

        {/* View All Reviews */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mt-12"
        >
            <button
                className="inline-flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 hover:shadow-xl hover:scale-105 transition-all duration-300 active:scale-95"
            >
                View All Reviews
                <FaArrowRight />
            </button>
        </motion.div>

    </div>
</section>


    </div>

</div>

        </section>
    );
}

export default TutorDetails;
