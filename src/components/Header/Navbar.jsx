import React, { useEffect } from 'react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { Menu, Search } from 'lucide-react'
import MobileMenu from '../MobileMenu'

function Navbar() {
    const [inputValue, setInputValue] = useState("")
    const navigate = useNavigate()
    const [open, setopen] = useState(false)

    function submitHandler() {
        if (inputValue.trim() !== "") {
            navigate(`/search?q=${inputValue}`)
        }
        setInputValue("")
    }
    // useEffect(() => {
    //     function handlescroll() {
    //         setopen(false)
    //     }
    //     window.addEventListener("scroll", handlescroll)
    //     return () => {
    //         window.removeEventListener("scroll", handlescroll)
    //     }
    // }, [])


    return (
        <div className='w-full sticky top-0'>
            <nav className='flex justify-between bg-black text-white px-5 py-4 items-center'>
                <div className='w-25 h-12 overflow-hidden'>
                    <Link to='/'>
                        <img src="https://i.ibb.co/20cr8XCD/png-clipart-logo-font-brand-product-line-breaking-news-logo-text-rectangle-thumbnail-removebg-previe.png" alt="" className='w-full h-full object-cover' />
                    </Link>

                </div>
                <ul className='md:flex lg:gap-10 gap-5 hidden'>
                    <li>
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                isActive ? "text-amber-500 bg-amber-50 rounded-full lg:px-4 px-2 py-2 font-bold lg:text-xl text-lg duration-400" : "font-bold lg:text-xl text-lg duration-400"
                            }
                        >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/technology"
                            className={({ isActive }) =>
                                isActive ? "text-amber-500 bg-amber-50 rounded-full lg:px-4 px-2 py-2 font-bold lg:text-xl text-lg duration-400" : "font-bold lg:text-xl text-lg duration-400"
                            }
                        >
                            Technology
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/cricket"
                            className={({ isActive }) =>
                                isActive ? "text-amber-500 bg-amber-50 rounded-full lg:px-4 px-2 py-2 font-bold lg:text-xl text-lg duration-400" : "font-bold lg:text-xl text-lg duration-400 lg:flex hidden"
                            }
                        >
                            Cricket
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/sport"
                            className={({ isActive }) =>
                                isActive ? "text-amber-500 bg-amber-50 rounded-full lg:px-4 px-2 py-2 font-bold lg:text-xl text-lg duration-400" : "font-bold lg:text-xl text-lg duration-400 lg:flex hidden"
                            }
                        >
                            Sport
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/finance"
                            className={({ isActive }) =>
                                isActive ? "text-amber-500 bg-amber-50 rounded-full lg:px-4 px-2 py-2  font-bold lg:text-xl text-lg duration-400" : "font-bold lg:text-xl text-lg duration-400 lg:flex hidden"
                            }
                        >
                            Finance
                        </NavLink>
                    </li>
                    {/* <li className='font-bold text-xl hover:text-amber-500 duration-400'><Link to='/'>Home</Link></li>
                    <li className='font-bold text-xl hover:text-amber-500 duration-400'><Link to='/technology'>Technology</Link></li>
                    <li className='font-bold text-xl hover:text-amber-500 duration-400'><Link to='/cricket'>Cricket</Link></li>
                    <li className='font-bold text-xl hover:text-amber-500 duration-400'> <Link to='/sport'>Sports</Link></li>
                    <li className='font-bold text-xl hover:text-amber-500 duration-400'><Link to='/finance'>Finance</Link></li> */}


                </ul>
                <div className='flex gap-2 items-center'>
                    <div className='flex gap-3 items-center relative'>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder='e.g Cricket'
                            className='px-2 py-1 border rounded border-white outline-none max-[450px]:hidden' />
                        <button onClick={submitHandler} className='bg-white text-black px-3 py-1 font-bold text-lg rounded border border-white cursor-pointer hover:bg-black hover:text-white duration-400 sm:flex hidden'>Submit</button>
                        <Search onClick={submitHandler} className=' cursor-pointer sm:hidden flex absolute right-1 max-[450px]:hidden' />
                    </div>
                    <Menu className='md:hidden flex cursor-pointer' size={32} onClick={() => setopen(!open)} />
                </div>
            </nav>
            {open && (
                <div className="animate-slideDown">
                <MobileMenu setopen = {setopen} open = {open} inputvalue = {inputValue} setinputvalue = {setInputValue} submitHandler = {submitHandler}/>
                </div>
            )}
        </div>
    )
}

export default Navbar
