import React from 'react'

const UpdateCartContext = React.createContext({
  cartItem: null,
  updateCartState: () => {},
  updatedLocalStorage: () => {},
  decrementQuantity: () => {},
  incrementQuantity: () => {},
})

export default UpdateCartContext
