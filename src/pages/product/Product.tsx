import React from 'react'
import "./Product.scss"
import Single from '../../componenets/single/Single.tsx'
import { singleProduct } from '../../data.tsx'

export default function Product() {
  return (
    <div className='product'>
      <Single  {...singleProduct}/>
    </div>
  )
}
