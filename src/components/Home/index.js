import {Component} from 'react'
import {Link} from 'react-router-dom'
import humps from 'humps'
import {
  MdOutlineSort,
  MdCheck,
  MdOutlineArrowDropDown,
  MdOutlineKeyboardArrowRight,
  MdOutlineKeyboardArrowLeft,
} from 'react-icons/md'
import {FaStar} from 'react-icons/fa'
import Cookies from 'js-cookie'
import ReactSlick from '../ReactSlick'
import Navbar from '../Navbar'
import LoadingView from '../LoadingView'
import Footer from '../Footer'
import './index.css'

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

const Option = ({option, selectedOption}) => {
  const {displayText, value} = option
  return (
    <li>
      <button
        type="button"
        onClick={() => this.setState({selectedOption: value})}
        className={`option-btn ${
          selectedOption === value ? 'selected-option' : ''
        }`}
      >
        {displayText}
        {selectedOption === value ? <MdCheck /> : null}
      </button>
    </li>
  )
}

const apiStatus = {
  loading: 'LOADING',
  failure: 'FAILURE',
  success: 'SUCCESS',
}

const Restaurants = ({restaurant}) => {
  const {imageUrl, name, cuisine, userRating, id} = restaurant
  const {rating, ratingColor, totalReviews} = userRating

  return (
    <li className="restaurant-list-item-container">
      <Link to={`/restaurant/${id}`} className="restaurant-list-item link-edit">
        <img src={imageUrl} className="restaurant-img" alt="restaurant-item" />
        <div>
          <p className="restaurant-name">{name}</p>
          <p className="restaurant-cuisine">{cuisine}</p>
          <div className="restaurant-rating-container">
            <FaStar color={ratingColor} />
            <span className="rastaurant-rating">{rating}</span>
            <span className="restaurant-rating-number">
              ({totalReviews} ratings)
            </span>
          </div>
        </div>
      </Link>
    </li>
  )
}

class Home extends Component {
  state = {
    carousalData: [],
    restaurantsData: [],
    isOpen: true,
    selectedOption: 'Lowest',
    activePage: 1,
    statusForOffer: apiStatus.loading,
    statusForData: apiStatus.loading,
  }

  componentDidMount() {
    this.getOffer()
    this.getRestaurants()
  }

  getRestaurants = async () => {
    const token = Cookies.get('jwt_token')
    const {activePage, selectedOption} = this.state
    const offset = (activePage - 1) * 9
    const res = await fetch(
      `https://apis.ccbp.in/restaurants-list?offset=${offset}&limit=${9}?sort_by_rating=${selectedOption}`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
    const data = await res.json()
    const formattedData = humps.camelizeKeys(data.restaurants)
    if (res.ok) {
      this.setState({
        statusForData: apiStatus.success,
        restaurantsData: formattedData,
      })
    } else this.setState({statusForData: apiStatus.failure})
    console.log(data)
  }

  getOffer = async () => {
    const token = Cookies.get('jwt_token')
    const res = await fetch('https://apis.ccbp.in/restaurants-list/offers', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    const data = await res.json()
    if (res.ok) {
      this.setState({
        carousalData: humps.camelizeKeys(data.offers),
        statusForOffer: apiStatus.success,
      })
    } else this.setState({statusForOffer: apiStatus.failure})
  }

  successViewForOffer = () => {
    const {carousalData} = this.state
    return <ReactSlick offerList={carousalData} />
  }

  getUIForOffer = () => {
    const {statusForOffer} = this.state

    switch (statusForOffer) {
      case 'LOADING':
        return (
          <div
            testid="restaurants-offers-loader"
            className="loading-view-offer-container loading-view"
          >
            <LoadingView />
          </div>
        )
      case 'SUCCESS':
        return this.successViewForOffer()
      default:
        return <h1>Failure</h1>
    }
  }

  getRestaurantsLists = () => {
    const {restaurantsData} = this.state

    return (
      <ul className="getrastaurants-lists-container">
        {restaurantsData.map(restaurant => (
          <Restaurants key={restaurant.id} restaurant={restaurant} />
        ))}
      </ul>
    )
  }

  successViewForRestaurants = () => {
    const {isOpen, selectedOption, activePage} = this.state
    return (
      <div className="home-success-restaurant-container">
        <div className="home-body-container">
          <div>
            <h1 className="home-restaurant-main-heading">
              Popular Restaurants
            </h1>
            <p className="home-restaurant-desc">
              Select Your favourite restaurant special dish and make your day
              happy...
            </p>
          </div>
          <div className="home-content-sorting-dropdown">
            <MdOutlineSort />
            <button
              type="button"
              onClick={() =>
                this.setState(prevState => ({isOpen: !prevState.isOpen}))
              }
            >
              Sort by Lowest <MdOutlineArrowDropDown />
            </button>
            {isOpen ? (
              <ul className="home-sorting-dropdown">
                {sortByOptions.map(option => (
                  <Option
                    key={option.id}
                    option={option}
                    selectedOption={selectedOption}
                  />
                ))}
              </ul>
            ) : null}
          </div>
        </div>
        <hr />
        {this.getRestaurantsLists()}
        <div>
          <button
            onClick={() =>
              this.setState(
                prevState => ({activePage: prevState.activePage - 1}),
                () => this.getRestaurants(),
              )
            }
            testid="pagination-left-button"
          >
            <MdOutlineKeyboardArrowLeft />
          </button>
          <span testid="active-page-number">{activePage} of 30</span>
          <button
            onClick={() =>
              this.setState(
                prevState => ({activePage: prevState.activePage + 1}),
                () => this.getRestaurants(),
              )
            }
            testid="pagination-right-button"
          >
            <MdOutlineKeyboardArrowRight />
          </button>
        </div>
      </div>
    )
  }

  getUIForRestaurants = () => {
    const {statusForData} = this.state

    switch (statusForData) {
      case 'LOADING':
        return (
          <div
            testid="restaurants-list-loader"
            className="loading-view-restaurant-container loading-view"
          >
            <LoadingView />
          </div>
        )
      case 'SUCCESS':
        return this.successViewForRestaurants()
      default:
        return <h1>Failure</h1>
    }
  }

  render() {
    return (
      <>
        <Navbar />
        {this.getUIForOffer()}
        {this.getUIForRestaurants()}
        <Footer />
      </>
    )
  }
}

export default Home
