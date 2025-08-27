import React from 'react'
import './Descriptionbox.css'

const Descriptionbox = () => {
  return (
    <div className='description-box'>
      <div className="description-box-navigator">
        <div className="description-box-nav-box">Description</div>
        <div className="description-box-nav-box fade">Reviews (122) </div>
      </div>
      <div className="description-box-decription">
       <p> Our e-commerce website is designed to provide customers with a smooth and enjoyable online shopping journey. With an intuitive interface and visually appealing layout, users can easily browse through categories, search for products, and view detailed product pages with high-quality images, descriptions, and ratings.
       </p>
        <p className='description-box-second-para'> Our e-commerce website is designed to provide customers with a smooth and enjoyable online shopping journey. With an intuitive interface and visually appealing layout, users can easily browse through categories, search for products, and view detailed product pages with high-quality images, descriptions, and ratings.
       </p>
      </div>
    </div>
  )
}

export default Descriptionbox
