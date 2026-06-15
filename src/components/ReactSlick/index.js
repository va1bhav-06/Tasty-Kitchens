import React, {Component} from 'react'
import Slider from 'react-slick'

import './index.css'

const Offer = ({offer}) => {
  const {imageUrl} = offer
  return (
    <div>
      <img className="react-slick-offer-img" src={imageUrl} alt="offer" />
    </div>
  )
}

export default class ReactSlider extends Component {
  render() {
    const {offerList} = this.props
    const settings = {
      dots: false,
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2000,
      arrows: false,
    }
    return (
      <div className="container">
        <Slider {...settings}>
          {offerList.map(offer => (
            <Offer key={offer.id} offer={offer} />
          ))}
        </Slider>
      </div>
    )
  }
}
