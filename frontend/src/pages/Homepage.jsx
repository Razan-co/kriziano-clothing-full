import React, { useState } from 'react'

import NewArrivals from '../components/NewArrivals';
import Categories from '../components/Categories';
import BudgetCollection from '../components/TypeBudgetCollection';
import OfferArrival from '../components/OfferArrival';
import FirstOrderOffer from '../components/FirstOrderOffer';
import Navbar from '../components/Navbar';
import TypeBudgetCollection from '../components/TypeBudgetCollection';

const Homepage = () => {

  return (
    <div className="font-sans relative">
      {/* Navbar */}
         
      {/* Homepage Full Image */}
      <div>
        <img
          src="/home.png"
          alt="Homepage Banner"
          className="w-full h-full sm:h-full md:h-screen object-cover"
        />
      </div>
       <Categories/>
       <NewArrivals/>
       <TypeBudgetCollection/>
       <OfferArrival/>
       <FirstOrderOffer/>
    </div>
  );
}

export default Homepage


