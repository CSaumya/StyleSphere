import React from 'react'
import './Breadcrump.css'
import breadcrump_arrow from '../../assets/breadcrum_arrow.png'

const Breadcrump = (props) => {
  const {product} = props;
  return (
    <div className='breadcrump'>
        HOME <img src={breadcrump_arrow} alt="" /> SHOP <img src={breadcrump_arrow} alt="" />
        {product.category} <img src={breadcrump_arrow} alt="" />
        {product.name}
    </div>
  )
}

export default Breadcrump
