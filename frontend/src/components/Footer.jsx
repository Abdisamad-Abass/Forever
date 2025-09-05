// eslint-disable-next-line no-unused-vars
import React from 'react'
import { assets } from '../assets/assets'
import { NavLink } from 'react-router-dom';

const Footer = () => {
  return (
    <div >
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            <div>
                <img src={assets.logo} className='w-32 mb-5' alt="" />
                <p className='w-full text-gray-600 md:w-2/3'>
                Discover timeless fashion designed for you. Quality, style, and comfort—crafted to last. Join our community for exclusive offers and updates!
                </p>
            </div>
            <div>
                <p className='mb-5 text-xl font-medium'>COMPANY</p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                    <li>
                        <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                            ? "text-primary font-semibold"
                            : "hover:text-primary transition-colors"
                        }
                        >
                        Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive
                            ? "text-primary font-semibold"
                            : "hover:text-primary transition-colors"
                        }
                        >
                        About Us
                        </NavLink>  
                    </li>
                    
                    <li>
                        <NavLink
                        to="/delivery"
                        className={({ isActive }) =>
                            isActive
                            ? "text-primary font-semibold"
                            : "hover:text-primary transition-colors"
                        }
                        >
                        Delivery
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                        to='/privacy-policy'
                        className={({ isActive }) =>
                            isActive
                            ? "text-primary font-semibold"
                            : "hover:text-primary transition-colors"
                        }
                        >
                        Privacy Policy
                        </NavLink>
                    </li>

                </ul>
            </div>
            <div>
                <p className='mb-5 text-xl font-medium'> GET IN TOUCH</p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                    <li>+254-746-340-754</li>
                    <li><a href="mailto:support@forever.com" className="text-blue-600">support@forever.com</a>.</li>
                </ul>
            </div>

        </div>
        <div>
            <hr />
            <p className="py-5 text-sm text-center text-gray-500"> Copyright
               &copy; {new Date().getFullYear()} Forever.com — All rights reserved.
            </p>
        </div>
    </div>
  )
}

export default Footer