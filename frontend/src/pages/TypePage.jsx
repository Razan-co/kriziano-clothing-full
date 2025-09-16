import React from 'react'

import TypeCategory from '../components/TypeCategory'
import TypeBudgetCollection from '../components/TypeBudgetCollection'
import TypeCollection from '../components/TypeCollection'
import TypeBuySets from '../components/TypeBuysets'
import { useParams } from 'react-router-dom'

const categoryData = {
  women: {
    title: "Women's Collection",
    description: "Discover timeless elegance with our exclusive women’s collection. From chic everyday wear to stunning occasion outfits, each piece is crafted for comfort and style. Our designs blend modern trends with classic sophistication. Perfectly tailored to celebrate every woman’s individuality. Redefine your wardrobe with fashion that empowers and inspires.",
    image: "/women col.png",
    buySetsImages: {
      main: "/womenimg.png",
      small: ["/womenimg1.png", "/womenimg2.png", "/womenimg2.png"]
    }
  },
  men: {
    title: "Men's Collection",
    description: "Elevate your style with our versatile men’s collection designed for every occasion. From sharp formal wear to casual everyday essentials, each piece reflects sophistication and comfort. Crafted with premium fabrics and modern cuts, our designs bring confidence to your look. Whether at work, events, or leisure, we’ve got you covered. Redefine your wardrobe with fashion that blends class and individuality.",
    image: "/men col.png",
    buySetsImages: {
      main: "/menimg.png",
      small: ["/menimg1.png", "/menimg2.png", "/menimg3.png"]
    }
  },
  kids: {
    title: "Kids' Collection",
    description: "Bring joy to little wardrobes with our playful kids’ collection. Designed with soft fabrics and vibrant colors, every piece ensures comfort and style. From casual wear to party outfits, we create looks kids love to wear. Safe, durable, and full of fun details for endless adventures. Fashion that keeps up with their energy and imagination.",
    image: "/kids col.png",
    buySetsImages: {
      main: "/kidsimg.png",
      small: ["/kidsimg1.png", "/kidsimg2.png", "/kidsimg3.png"]
    }
  }
}
const TypePage = () => {
    const { category } = useParams()
  const data = categoryData[category] || categoryData.women

  
  return (
     <>
      <TypeCollection category={category} title={data.title} description={data.description} image={data.image} />  
      <TypeBuySets images={data.buySetsImages} />
      <TypeCategory category={category} /> 
        {/* Static Banner */}
      <div className="w-full mx-auto">
        <img
          src="/arrival.png"
          alt="New Arrival Banner"
          className="w-full h-auto object-cover shadow-md"
        />
      </div>
      <TypeBudgetCollection category={category} />
    </>
  )
}

export default TypePage
