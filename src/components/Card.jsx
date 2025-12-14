import React from 'react'
import { Link } from 'react-router-dom'

function Card(props) {
    return (
        <Link to={`${props.url}`} target='_blank'>
        <div className='flex flex-col gap-3 rounded border p-2 min-h-100'>
            <div className='w-full h-54 overflow-hidden'>
                <img src={props.img} alt="" className='w-full h-full object-cover rounded-xl' onError={(e)=>{
                    e.target.src = "https://upload.wikimedia.org/wikipedia/commons/d/d1/Image_not_available.png"
                }} />
            </div>
            <div className='flex flex-col gap-1'>
                <h2 className='text-lg font-bold'>{props.title}</h2>
                <p className='text-lg font-semibold'><span>Source : </span>{props.source}</p>
                <p>{props.publishedAt}</p>
            </div>
        </div>
        </Link>
    )
}

export default Card
