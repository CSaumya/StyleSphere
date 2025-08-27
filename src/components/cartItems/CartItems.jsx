import React, { useContext } from 'react'
import './CartItems.css'
import { ShopContext } from '../../context/ShopContext'
import remove_icon from '../../assets/cart_cross_icon.png'

const CartItems = () => {
    const {getTotalCartAmout,all_product, cartItems,removeFromCart} = useContext(ShopContext);
  return (
    <div className='cart-items'>
      <div className="cartitems-format-main">
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      {all_product.map((e)=>{
        if(cartItems[e.id] > 0){
            return <div key={e.id}>
            <div className="cart-items-format cartitems-format-main">
            <img src={e.image} alt="" className='carticon-product-icon'/>
            <p>{e.name}</p>
            <p>${e.new_price}</p>
            <button className='cart-items-quantity'>{cartItems[e.id]}</button>
            <p>${Number(e.new_price) * cartItems[e.id]}</p>
            <img className='cart-items-remove-icon' src={remove_icon} onClick={() => {removeFromCart(e.id)}} alt="" />
        </div>
        <hr />
      </div>
        }
        return null;
      })}
      <div className="cart-items-down">
        <div className="cart-items-total">
            <h1>Cart Totals</h1>
            <div>
                <div className="cart-items-total-items">
                    <p>Subtotal</p>
                    <p>${getTotalCartAmout()}</p>
                </div>
                <hr />
                <div className="cart-items-total-items">
                    <p>Shipping</p>
                    <p>Free</p>
                </div>
                <hr />
                <div className="cart-items-total-items">
                    <h3>Total</h3>
                    <h3>${getTotalCartAmout()}</h3>
                </div>
            </div>
            <button>PROCEED TO CHECKOUT</button>
        </div>
        <div className="cart-items-promocode">
            <p>If you have h promo code. Enter it here</p>
            <div className="cart-items-promobox">
                <input type="text" placeholder='Promo-Code' />
                <button>Submit</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default CartItems
