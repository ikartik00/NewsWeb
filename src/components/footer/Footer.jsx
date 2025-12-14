import React from 'react'
import { Link } from 'react-router-dom'
import { Facebook } from 'lucide-react'
import { Instagram } from 'lucide-react'
import { Twitter } from 'lucide-react'
import { Youtube } from 'lucide-react'

function Footer() {
    return (
        <div className='w-full bg-black text-white pt-4'>
            <div className='flex sm:justify-between max-w-7xl mx-auto border-b-2 pb-4 sm:flex-row flex-col justify-center items-center sm:gap-0 gap-4 px-5'>
                <div className='text-3xl'>
                    <h2 className='text-lg text-slate-400'>Subscribe to Our <br /> <span className='text-2xl text-white'>NEWSLETTER</span></h2>
                </div>
                <div className='flex items-center sm:w-1/2 w-full relative'>
                    <input type="text" placeholder='Enter Email Address' className='outline-none text-white sm:text-lg text-sm font-bold border w-full px-2 py-2 rounded-full' />
                    <button className='px-5 py-1 rounded-full bg-white text-black absolute right-1'>Submit</button>
                </div>
            </div>
            <div className='flex justify-between max-w-7xl mx-auto items-center px-5'>
                <div className='w-1/3'>
                    <Link to='/'>
                        <img src="https://i.ibb.co/20cr8XCD/png-clipart-logo-font-brand-product-line-breaking-news-logo-text-rectangle-thumbnail-removebg-previe.png" alt="" className='w-37.5' />
                    </Link>
                </div>
                <div className='flex sm:gap-8 gap-3  items-center justify-center w-1/3'>
                    <Facebook className='cursor-pointer' />
                    <Instagram className='cursor-pointer' />
                    <Twitter className='cursor-pointer' />
                    <Youtube className='cursor-pointer' />
                </div>
                <ul className='w-1/3 flex flex-col items-end'>
                    <h2 className='text-xl font-bold text-right'>Links</h2>
                    <li className='font-semibold sm:text-lg text-sm hover:text-amber-500 duration-400'><Link to='/technology'>Technology</Link></li>
                    <li className='font-semibold sm:text-lg text-sm hover:text-amber-500 duration-400'><Link to='/cricket'>Cricket</Link></li>
                    <li className='font-semibold sm:text-lg text-sm hover:text-amber-500 duration-400'> <Link to='/sport'>Sports</Link></li>
                    <li className='font-semibold sm:text-lg text-sm hover:text-amber-500 duration-400'><Link to='/finance'>Finance</Link></li>
                </ul>
            </div>
            <p className='text-center sm:text-lg text-sm bg-gray-900 py-4'>© @2025 Copyright All Rights Reserved</p>
        </div>
    )
}

export default Footer
