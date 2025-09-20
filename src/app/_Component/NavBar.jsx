"use client";

import React from 'react'
import { usePathname } from "next/navigation";
import Link from 'next/link';
import GetStarted from './GetStarted';

const NavBar = () => {
  const pathname = usePathname();
  const NavItem = [
    { name: "Home", link: "/" },
    { name: "Courses", link: "/courses" },
    { name: "About Us", link: "/aboutus" },
    { name: "Contact Us", link: "/contactus" },
  ];

  return (
    <>
      <header className='sticky top-0 z-50 shadow-sm bg-white'>
        <nav className="bg-white border-gray-200 px-4 lg:px-6  py-2.5 dark:bg-gray-800">
          <div className="flex flex-wrap justify-between items-center mx-auto ">
            <a href="#" className="flex items-center">
              <img
                src="https://flowbite.com/docs/images/logo.svg"
                className="mr-3 h-6 sm:h-9"
                alt="Flowbite Logo"
              />
              <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">
                Flowbite
              </span>
            </a>
            <div className="flex items-center lg:order-2">
              <Link
                href="/login"
                className="text-gray-800 dark:text-white hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 dark:hover:bg-gray-700 focus:outline-none dark:focus:ring-gray-800"
              >
                Log in
              </Link>

              <GetStarted x={2} y={6} />

              <button
                data-collapse-toggle="mobile-menu-2"
                type="button"
                className="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                aria-controls="mobile-menu-2"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
              </button>
            </div>
            <div
              className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
              id="mobile-menu-2"
            >
              <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                {NavItem.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.link}
                      className={`block py-2 pr-4 pl-3  lg:p-0
                        ${pathname === item.link
                          ? "text-purple-700 dark:text-white font-bold border-b-2"
                          : "text-gray-700 dark:text-gray-400"
                        }
                        hover:text-blue-700 dark:hover:text-white`}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default NavBar;
