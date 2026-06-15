import React from 'react'

const UpdateCartContext = React.createContext({
  cartItem: null,
  updatedLocalStorage: () => {},
  decrementQuantity: () => {},
  incrementQuantity: () => {},
})

export default UpdateCartContext
