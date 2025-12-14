import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Search } from 'lucide-react'

function MobileMenu(props) {
    return (
        <ul className='flex flex-col bg-gray-700 text-black gap-4 justify-center items-center py-2 transition-all duration-200'>
            <li>
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "text-amber-500 font-bold lg:text-xl text-lg duration-400 border-b-4 border-white" : "font-bold lg:text-xl text-lg duration-400 border-b-4 border-white"
                    }
                    onClick={() => { props.setopen(false) }}
                >
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/technology"
                    className={({ isActive }) =>
                        isActive ? "text-amber-500 font-bold lg:text-xl text-lg duration-400 border-b-4 border-white" : "font-bold lg:text-xl text-lg duration-400 border-b-4 border-white"
                    }
                    onClick={() => { props.setopen(false) }}
                >
                    Technology
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/cricket"
                    className={({ isActive }) =>
                        isActive ? "text-amber-500 font-bold lg:text-xl text-lg duration-400 border-b-4 border-white" : "font-bold lg:text-xl text-lg duration-400 border-b-4 border-white"
                    }
                    onClick={() => { props.setopen(false) }}
                >
                    Cricket
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/sport"
                    className={({ isActive }) =>
                        isActive ? "text-amber-500 font-bold lg:text-xl text-lg duration-400 border-b-4 border-white" : "font-bold lg:text-xl text-lg duration-400 border-b-4 border-white"
                    }
                    onClick={() => { props.setopen(false) }}
                >
                    Sport
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/finance"
                    className={({ isActive }) =>
                        isActive ? "text-amber-500 font-bold lg:text-xl text-lg duration-400 border-b-4 border-white" : "font-bold lg:text-xl text-lg duration-400 border-b-4 border-white"
                    }
                    onClick={() => { props.setopen(false) }}
                >
                    Finance
                </NavLink>
            </li>
            <div className='gap-2 items-center max-[450px]:flex hidden'>
                <div className='flex gap-3 items-center relative flex-col'>
                    <input
                        type="text"
                        value={props.inputvalue}
                        onChange={(e) => props.setinputvalue(e.target.value)}
                        placeholder='e.g Cricket'
                        className='px-2 py-1 border rounded border-white outline-none' />
                    <button onClick={props.submitHandler} className='bg-white text-black px-3 py-1 font-bold text-lg rounded border border-white cursor-pointer hover:bg-black hover:text-white duration-400'>Submit</button>
                </div>
            </div>
        </ul>
    )
}

export default MobileMenu
