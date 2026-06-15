import {Component, useState} from 'react'
import humps from 'humps'
import Cookies from 'js-cookie'
import {FaStar} from 'react-icons/fa'
import Navbar from '../Navbar'
import Footer from '../Footer'
import LoadingView from '../LoadingView'
import './index.css'

const apiStatus = {
  loading: 'LOADING',
  failure: 'FAILURE',
  success: 'SUCCESS',
}

const Food = ({food}) => {
  const [isAddedToCart, addToCart] = useState(false)
  const {imageUrl, name, rating, cost, foodType, id} = food
  const cartData = JSON.parse(localStorage.getItem('cartData'))
  let quantity = 0

  const addItemToCart = () => {
    addToCart(prevState => !prevState)
    const data = {
      cost,
      quantity: 1,
      id,
      imageUrl,
      name,
    }
    const exisingItem = JSON.parse(localStorage.getItem('cartData'))
    if (exisingItem !== null) {
      const updatedCartItem = [...exisingItem, data]
      localStorage.setItem('cartData', JSON.stringify(updatedCartItem))
    } else localStorage.setItem('cartData', JSON.stringify([data]))
  }

  if (localStorage.getItem('cartData') !== null) {
    const existFood = cartData.find(item => item.id === id)
    if (existFood !== undefined) quantity = existFood.quantity
  }

  return (
    <li className="food-item-container" testid="foodItem">
      <img src={imageUrl} className="food-img" alt="" />
      <div className="food-container">
        <p className="food-name">{name}</p>
        <p className="food-price">&#8377; {cost}</p>
        <div>
          <div className="food-rating">
            <span>
              <FaStar color="#FFCC00" size={15} />
            </span>
            <span className="food-rating-number">{rating}</span>
          </div>
        </div>
        {quantity !== 0 ? (
          <div className="row quantity-change-btn">
            <button>-</button>
            <span>{quantity}</span>
            <button>+</button>
          </div>
        ) : (
          <button
            type="button"
            className="food-add-btn"
            onClick={addItemToCart}
          >
            ADD
          </button>
        )}
      </div>
    </li>
  )
}

class RestaurantDetails extends Component {
  state = {status: apiStatus.loading, restaurantDetailsData: []}

  componentDidMount() {
    this.getRestaurantDetails()
  }

  getRestaurantDetails = async () => {
    const {match} = this.props
    const {id} = match.params
    const token = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/restaurants-list/${id}`
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    const data = await res.json()
    if (res.ok) {
      this.setState({
        status: apiStatus.success,
        restaurantDetailsData: humps.camelizeKeys(data),
      })
    } else this.setState({status: apiStatus.failure})
  }

  restaurantDetailsSuccessView = () => {
    const {restaurantDetailsData} = this.state
    const {
      imageUrl,
      name,
      location,
      cuisine,
      rating,
      reviewsCount,
      costForTwo,
      foodItems,
    } = restaurantDetailsData
    return (
      <>
        <div className="restaurant-details-success-view-container">
          <div className="restaurant-details">
            <img
              src={imageUrl}
              className="restaurant-details-img"
              alt="restaurant"
            />
            <div>
              <h1 className="restaurant-details-family restaurant-details-name">
                {name}
              </h1>
              <p className="restaurant-details-family restaurant-details-location">
                {cuisine}
              </p>
              <p className="restaurant-details-family restaurant-details-location">
                {location}
              </p>
              <div className="restaurant-details-rating-price-container">
                <div>
                  <div className="restaurant-details-rating-container">
                    <span>
                      <FaStar />
                    </span>
                    <span>{rating}</span>
                  </div>
                  <span className="restaurant-details-common-rating-count">
                    {reviewsCount}+ ratings
                  </span>
                </div>
                <span className="seperator" />
                <div>
                  <span className="restaurant-details-rating-container">
                    &#8377; {costForTwo}
                  </span>
                  <span className="restaurant-details-common-rating-count restaurant-details-para">
                    Cost for two
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ul className="food-items-list-container">
          {foodItems.map(food => (
            <Food key={food.id} food={food} />
          ))}
        </ul>
      </>
    )
  }

  loadingView = () => (
    <div>
      <LoadingView />
    </div>
  )

  getRestaurantDetailsUI = () => {
    const {status} = this.state

    switch (status) {
      case 'LOADING':
        return this.loadingView()
      case 'SUCCESS':
        return this.restaurantDetailsSuccessView()
      default:
        return <h1>Failure</h1>
    }
  }

  render() {
    return (
      <>
        <Navbar />
        {this.getRestaurantDetailsUI()}
        <Footer />
      </>
    )
  }
}

export default RestaurantDetails
