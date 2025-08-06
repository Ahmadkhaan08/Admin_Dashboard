import React from 'react'
import "./User.scss"
import Single from '../../componenets/single/Single.tsx'
import { singleUser } from '../../data.tsx'

export default function User() {
  return (
    <div className='user'>
      <Single {...singleUser}/> </div>
  )
}
