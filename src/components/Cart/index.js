import {Component} from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import './index.css'

const CartItem = ({item, incrementQuantity, decrementQuantity}) => {
  const {imageUrl, name, cost, quantity, id} = item
  return (
    <li className="cart-table-heading">
      <div className="row">
        <img src={imageUrl} className="cart-item-img" alt="" />
        <p className="cart-item-name">{name}</p>
      </div>
      <div className="row quantity-change-btn">
        <button onClick={() => decrementQuantity(id, quantity)}>-</button>
        <span>{quantity}</span>
        <button onClick={() => incrementQuantity(id)}>+</button>
      </div>
      <p className="row cart-item-cost">&#8377; {cost * quantity}.00</p>
    </li>
  )
}

class Cart extends Component {
  state = {
    cartItem: JSON.parse(localStorage.getItem('cartData')),
    isPlaceOrder: false,
  }

  getTotalOrderValue = () => {
    const {cartItem} = this.state
    const totalOrderValue = cartItem.reduce(
      (acc, item) => acc + item.cost * item.quantity,
      0,
    )
    return totalOrderValue
  }

  updatedLocalStorage = () => {
    const {cartItem} = this.state
    if (cartItem.length === 0) localStorage.removeItem('cartData')
    else localStorage.setItem('cartData', JSON.stringify(cartItem))
  }

  incrementQuantity = id => {
    this.setState(
      prevState => ({
        cartItem: prevState.cartItem.map(item => {
          if (item.id === id) {
            return {...item, quantity: item.quantity + 1}
          }
          return item
        }),
      }),
      () => this.updatedLocalStorage(),
    )
  }

  decrementQuantity = (id, quantity) => {
    if (quantity > 1) {
      this.setState(
        prevState => ({
          cartItem: prevState.cartItem.map(item => {
            if (item.id === id) {
              return {...item, quantity: item.quantity - 1}
            }
            return item
          }),
        }),
        () => this.updatedLocalStorage(),
      )
    } else
      this.setState(
        prevState => ({
          cartItem: prevState.cartItem.filter(item => item.id !== id),
        }),
        () => this.updatedLocalStorage(),
      )
  }

  placeOrder = () => {
    this.setState(prevState => ({isPlaceOrder: !prevState.isPlaceOrder}))
  }

  placeOrderView = () => (
    <div className="cart-container">
      <Navbar />
      <div className="cart-order-container">
        <div className="cart-empty-container">
          <img
            src="https://res.cloudinary.com/deejwsc4b/image/upload/v1781270841/check-circle.1_1_bu2gti.png"
            alt=""
          />
          <p className="cart-placeorder-view-msg">Payment Successful</p>
          <p className="cart-placeorder-view-desc">
            Thank you for ordering <br /> Your payment is successfully
            completed.
          </p>
          <button className="logout-btn">Go To Home Page</button>
        </div>
      </div>
    </div>
  )

  cartOrderView = () => {
    const {cartItem} = this.state

    return (
      <div>
        <Navbar />
        <div className="cart-main-container">
          <div className="cart-item-order-container">
            <div className="cart-table-heading">
              <p className="row">Item</p>
              <p className="row">Quantity</p>
              <p className="row">Price</p>
            </div>
            <ul className="cart-order-list-container">
              {cartItem.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                  incrementQuantity={this.incrementQuantity}
                  decrementQuantity={this.decrementQuantity}
                />
              ))}
            </ul>
            <hr className="dashed-line" />
            <div className="cart-total-price-container">
              <p className="cart-order-total-txt">Order Total :</p>
              <p>&#8377; {this.getTotalOrderValue()}.00</p>
            </div>
            <div className="cart-place-order-btn">
              <button className="logout-btn" onClick={this.placeOrder}>
                Place Order
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  noOrderView = () => (
    <div className="cart-container">
      <Navbar />
      <div className="cart-order-container">
        <div className="cart-empty-container">
          <img
            src="https://res.cloudinary.com/deejwsc4b/image/upload/v1781181991/empty_cart_ko6vck.png"
            alt=""
          />
          <h1 className="cart-order-heading">No Orders Yet!</h1>
          <p className="cart-order-desc">
            Your cart is empty. Add something from the menu.
          </p>
          <button type="button" className="logout-btn">
            Order Now
          </button>
        </div>
      </div>
    </div>
  )

  render() {
    const {cartItem, isPlaceOrder} = this.state
    return isPlaceOrder
      ? this.placeOrderView()
      : cartItem == null
      ? this.noOrderView()
      : cartItem.length == 0
      ? this.noOrderView()
      : this.cartOrderView()
  }
}

export default Cart
