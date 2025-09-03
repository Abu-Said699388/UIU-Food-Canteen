import React from 'react';
import { LuLogIn } from "react-icons/lu";
import { useSelector } from 'react-redux';
import { FaCartPlus } from "react-icons/fa6";
import Login from './Login';

const Navbar = () => {
    const cartstate = useSelector((state) => state.cartReducer);

    return (
        <div>
            <header className='fixed top-0 left-0 z-50 w-full shadow-lg'>
                <div className='container h-auto px-4 mx-auto max-w-screen-2xl xl:px-9'>
                    <div className="navbar bg-base-100">
                        <div className="navbar-start">
                            <div className="dropdown">
                                <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="w-5 h-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M4 6h16M4 12h8m-8 6h16" />
                                    </svg>
                                </div>
                                <ul
                                    tabIndex={0}
                                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                                    <li><a href='/'>Home</a></li>
                                    <li>
                                        <a>Foods</a>
                                        <ul className="p-2">
                                            <li><a href='/allPizza' >Pizza</a></li>
                                            <li><a>Mobile</a></li>
                                            <li><a>TV</a></li>
                                        </ul>
                                    </li>
                                    <li><a>Contact</a></li>
                                </ul>
                            </div>
                            <a href='/'>
                                <img
                                    className="rounded-full logo w-[50px]"
                                    src="../../public/image/logo.png"
                                    alt="logo"
                                />
                            </a>
                        </div>

                        <div className="hidden navbar-center lg:flex">
                            <ul className="px-1 menu menu-horizontal">
                                <li><a href='/'>Home</a></li>
                                <li>
                                    <details>
                                        <summary>Foods</summary>
                                        <ul className="p-2">
                                            <li><a href='/allPizza' >Pizza</a></li>
                                            <li><a>Mobile</a></li>
                                            <li><a>TV</a></li>
                                        </ul>
                                    </details>
                                </li>
                                <li><a>Contact</a></li>
                            </ul>
                        </div>

                        <div className="navbar-end">
                            <div className='lg:flex'>
                                <div className="mr-3 dropdown dropdown-end">
                                    <div tabIndex={0} role="button">
                                        <div className="indicator top-1.5">
                                            <a href="/cart"><FaCartPlus /></a>
                                            <span className="badge -top-2 badge-sm indicator-item">{cartstate.cartItems.length}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                className="px-2 py-1 text-xs btn btn-active btn-primary lg:px-4 lg:py-2 lg:text-base"
                                style={{ height: '30px', fontSize: '12px' }}
                                onClick={() => document.getElementById('my_modal_3').showModal()}
                            >
                                <LuLogIn size={16} className="lg:hidden" />
                                <LuLogIn size={24} className="hidden lg:block" />
                                Login
                            </button>
                            
                        </div>
                    </div>
                </div>
            </header>

            {/* Ensure the Login component is correctly placed and doesn't display unnecessary text */}
            <Login />
        </div>
    );
};

export default Navbar;
