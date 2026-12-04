import React from 'react';
import Navbar from '../Components/Navbar';
import CategoryCard from '../Components/CategoryCard';
import Banner from '../Components/Banner';
import StartsSection from '../Components/StartsSection';
import WhyChooseUs from '../Components/WhyChooseUs';
import HowItWorks from '../Components/HowItWorks';


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            {/* <StartsSection></StartsSection> */}
          <div>
            <div className='p-5'><CategoryCard></CategoryCard></div>
          </div>
          <WhyChooseUs></WhyChooseUs>
          <HowItWorks></HowItWorks>
        </div>
    );
};

export default Home;