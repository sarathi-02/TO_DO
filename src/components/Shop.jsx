import React, { useState } from 'react'
import Productsitems from './Productsitems'
const Shop = () => {
    let [product,setProduct] = useState({name:"iphone7",price:100000,discription:"8Gb Ram"})
  return (

    <div><h1>Welcome To My Shop</h1>
    <Productsitems value={product}/>
    </div>

  )
}

export default Shop