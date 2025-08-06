import React from 'react'
import "./Menu.scss"
import {menu} from "../../data.tsx"
import { Link } from 'react-router-dom'


export default function Menu() {
  return (
    <div className='menu'>
        {
        menu.map(item=>{
            return(
        <div className="item" key={item.id}>
            <div className="title">{item.title}</div>
            {item.listItems.map(listItem=>{
                return (
                    <Link to={listItem.url} className='listItem' key={listItem.id}>
                        <img src={listItem.icon} alt="" />
                        <span className='listItemTitle'>{listItem.title}</span>
                    </Link>
                )
            })}
        </div>)})}
    </div>
  )
}
