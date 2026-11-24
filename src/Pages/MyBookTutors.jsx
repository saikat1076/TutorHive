import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import Loading from "../Components/Loading";
import axios from "axios";
import Swal from "sweetalert2";
import {
    FaStar,
    FaRegStar,
    FaEnvelope,
    FaMoneyBillWave,
    FaCheckCircle,
    FaBookOpen,
    FaUserGraduate,
    FaPen
} from "react-icons/fa";
import { FiUsers } from "react-icons/fi";

function MyBookedTutors() {
    const { user } = useContext(AuthContext);
    const [bookedTutors, setBookedTutors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookedTutors = async () => {
            if (!user?.email) {
                setLoading(false); 
                return;
            }

            try {
                const response = await axios.get(
                    `https://tutor-hive-sever.vercel.app/book-tutors?email=${user.email}`,
                    { withCredentials: true }
                );
                setBookedTutors(response.data);
            } catch (error) {
                console.error("Error fetching booked tutors:", error);
            } finally {
                setLoading(false); 
            }
        };

        fetchBookedTutors();
    }, [user.email]);

const handleSubmit = (t, te, e, r) => {
  const addReview = {
    tutorEmail: te,
    email: e,
    review: t,
    currentReviewCount: r+1,
    rating:4,
    date: new Date().toISOString()
  };

    fetch("http://localhost:5000/reviews",{
        method:'POST',
        headers:{
            'content-type':'application/json'
        },
        body:JSON.stringify(addReview)
    })
    .then(res=>res.json())
    .then(data=>{
        console.log(data);
        if (data.insertedId) {
                            Swal.fire({
                                title: 'Success!',
                                text: 'Review Added Successfully',
                                icon: 'success',
                                confirmButtonText: 'Cool'
                            })
                        }
    })

};


    const handleAddReview = async (tutorEmail, email, currentReviewCount) => {
     const { value: text } = await Swal.fire({
  input: "textarea",
  inputLabel: "Message",
  inputPlaceholder: "Type your message here...",
  inputAttributes: { "aria-label": "Type your message here" },
  showCancelButton: true
});
if (text) {
    Swal.fire("Sucesess");
    console.log(text);
    handleSubmit(text,tutorEmail,email,currentReviewCount);
}

}  

    if (loading) {
        return (
            <div className="text-center mt-10">
                <Loading />
            </div>
        );
    }

    if (!bookedTutors.length) {
        return (
            <p className="text-center mt-10 text-lg text-gray-700">
                No booked tutors found.
            </p>
        );
    }

    


return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 px-4 py-12 md:px-8">
        <div className="max-w-7xl mx-auto">

            {/* Header */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold mb-5">
                    <FaBookOpen />
                    Your Learning Journey
                </div>

                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800">
                    My Booked{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                        Tutors
                    </span>
                </h1>

                <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                    Manage your booked tutors and continue your journey
                    towards better learning.
                </p>

                <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mt-6"></div>
            </div>

            {/* Summary */}
            <div className="flex justify-between items-center mb-8 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">
                        Your Tutors
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        All your booked tutors in one place.
                    </p>
                </div>

                <div className="flex items-center gap-3 bg-blue-50 px-4 py-3 rounded-xl">
                    <FiUsers className="text-2xl text-blue-600" />
                    <div>
                        <p className="text-xs text-gray-500">Total Booked</p>
                        <p className="text-xl font-bold text-blue-700">
                            {bookedTutors.length}
                        </p>
                    </div>
                </div>
            </div>

            {/* Tutor Cards */}
            {bookedTutors.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 py-20 text-center">
                    <FaUserGraduate className="text-6xl text-blue-200 mx-auto mb-5" />
                    <h2 className="text-2xl font-bold text-gray-800">
                        No Tutors Booked Yet
                    </h2>
                    <p className="text-gray-500 mt-2">
                        Explore tutors and start your learning journey!
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
                    {bookedTutors.map((tutor) => (
                        <div
                            key={tutor._id}
                            className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                        >
                            {/* Image */}
                            <div className="relative overflow-hidden h-56">
                                <img
                                    src={tutor.image}
                                    alt={tutor.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                                <span className="absolute top-4 right-4 flex items-center gap-1.5 bg-green-500 text-white text-xs font-bold px-3 py-2 rounded-full shadow-lg">
                                    <FaCheckCircle />
                                    Booked
                                </span>

                                <span className="absolute bottom-4 left-4 bg-white/95 text-blue-700 text-xs font-bold px-3 py-2 rounded-full">
                                    {tutor.language} Tutor
                                </span>
                            </div>

                            {/* Content */}
                            <div className="p-5">
                                <h2 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors mb-4">
                                    {tutor.name}
                                </h2>

                                {/* Price */}
                                <div className="flex items-center justify-between bg-blue-50 rounded-xl p-3 mb-3">
                                    <div>
                                        <p className="text-xs text-gray-500 font-medium">
                                            Tutoring Price
                                        </p>
                                        <p className="text-xl font-extrabold text-blue-700">
                                            BDT {tutor.price}
                                        </p>
                                    </div>
                                    <FaMoneyBillWave className="text-2xl text-blue-500" />
                                </div>

                                {/* Email */}
                                <div className="flex items-start gap-3 py-3 border-b border-gray-100">
                                    <FaEnvelope className="text-blue-500 mt-1 shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-xs text-gray-400 font-medium">
                                            Tutor Email
                                        </p>
                                        <p className="text-sm text-gray-700 font-medium break-all">
                                            {tutor.tutorEmail}
                                        </p>
                                    </div>
                                </div>

                                {/* Review */}
                                <div className="flex items-center justify-between mt-4">
                                    <div>
                                        <p className="text-xs text-gray-400 font-medium">
                                            Total Reviews
                                        </p>
                                        <p className="flex items-center gap-2 text-lg font-bold text-slate-800 mt-1">
                                            <FaStar className="text-yellow-400" />
                                            {tutor.review}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() =>
                                            handleAddReview(
                                                tutor.tutorEmail,
                                                user.email,
                                                tutor.review
                                            )
                                        }
                                        className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 active:scale-95"
                                    >
                                        <FaPen />
                                        Add Review
                                    </button>
                                </div>
                            </div>

                            {/* Bottom Accent */}
                            <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"></div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    </div>
);

}

export default MyBookedTutors;
