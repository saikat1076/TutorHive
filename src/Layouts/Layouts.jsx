import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Ads from "../Components/Ads";


const Layouts = () => {
    return (
        <div className='lg:mx-5 text-black'>
            <Navbar></Navbar>
            <div className="min-h-[calc(100vh-550px)]">
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
            <Ads></Ads>
        </div>
       

    );
};

export default Layouts;