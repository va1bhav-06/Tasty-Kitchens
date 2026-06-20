import {Component} from 'react'
import {Switch, Route} from 'react-router-dom'
import './App.css'
import Login from './components/Login'
import Home from './components/Home'
import RestaurantDetails from './components/RestaurantDetails'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import UpdateCartContext from './context/UpdateCartContext'

const sortByOptions = [
  {
    id: 0,
    displayText: 'Highest',
    value: 'Highest',
  },
  {
    id: 2,
    displayText: 'Lowest',
    value: 'Lowest',
  },
]

class App extends Component {
  state = {cartItem: JSON.parse(localStorage.getItem('cartData')) ? JSON.parse(localStorage.getItem('cartData')) : []}

  updateLocalStorage = () => {
    const {cartItem} = this.state
    if (cartItem.length === 0) localStorage.removeItem('cartData')
    else localStorage.setItem('cartData', JSON.stringify(cartItem))
  }

  updateCartState = data => {
    const {cartItem} = this.state
    if (cartItem !== null) {
      this.setState(prevState => ({cartItem: [...prevState.cartItem, data]}))
    } else this.setState({cartItem: data})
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
      () => this.updateLocalStorage(),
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
        () => this.updateLocalStorage(),
      )
    } else
      this.setState(
        prevState => ({
          cartItem: prevState.cartItem.filter(item => item.id !== id),
        }),
        () => this.updateLocalStorage(),
      )
  }

  render() {
    const {cartItem} = this.state
    return (
      <UpdateCartContext.Provider
        value={{
          cartItem,
          updateLocalStorage: this.updateLocalStorage,
          updateCartState: this.updateCartState,
          decrementQuantity: this.decrementQuantity,
          incrementQuantity: this.incrementQuantity,
        }}
      >
        <Switch>
          <Route exact path="/" component={Home} />
          <Route exact path="/login" component={Login} />
          <Route exact path="/restaurant/:id" component={RestaurantDetails} />
          <Route exact path="/cart" component={Cart} />
          <Route component={NotFound} />
        </Switch>
      </UpdateCartContext.Provider>
    )
  }
}

export default App
