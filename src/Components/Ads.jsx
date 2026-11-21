import { useEffect, useState } from "react";

const Ads = ()=>{
const [show,setShow]=useState(false);
useEffect(()=>{
    setShow(false);
    const timer = setTimeout(()=>{
        setShow(true);
    },1000)
    return()=>clearTimeout(timer);
}

    ,[]);
   if (!show) return null;

 return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4">

      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-8 text-center shadow-2xl">

        <button
  onClick={() => setShow(false)}
  className="absolute right-2 top-4 rounded-lg bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-200 hover:text-indigo-900"
>
  Close
</button>
        <div className="mb-5">
          <h2 className="text-2xl font-extrabold tracking-tight text-indigo-700">
            🐝 TutorHive
          </h2>
          <p className="mt-1 text-xs font-medium tracking-widest text-gray-400">
            LEARN • GROW • SUCCEED
          </p>
        </div>

        <h1 className="text-3xl font-extrabold leading-tight text-gray-800">
          Special Offer
          <span className="block text-indigo-600">
            Just For You!
          </span>
        </h1>

        <div className="mx-auto my-7 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-xl ring-8 ring-indigo-100">
          <span className="text-5xl font-black">30%</span>
          <span className="text-sm font-bold tracking-widest">DISCOUNT</span>
        </div>

        <p className="mx-auto max-w-xs text-sm leading-7 text-gray-600">
          Your learning journey deserves the best!
          Connect with expert tutors and make every
          learning moment count with TutorHive.
        </p>

        <div className="mt-7 rounded-2xl bg-indigo-100/70 px-5 py-4">
          <p className="text-sm font-semibold text-indigo-700">
            🎓 Find Your Perfect Tutor Today!
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Quality education starts with the right guidance.
          </p>
        </div>

        <p className="mt-5 text-xs font-medium text-gray-400">
          Thank you for being a part of TutorHive ❤️
        </p>

      </div>
    </div>
  );
};

export default Ads;