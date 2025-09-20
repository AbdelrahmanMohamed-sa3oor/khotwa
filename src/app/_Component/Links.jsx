import React from 'react'

const Links = () => {
   const NavItem = [
    { name: "Home", link: "/" },
    { name: "Courses", link: "/courses" },
    { name: "About Us", link: "/aboutus" },
    { name: "Contact Us", link: "/contactus" },
  ];
  return (
    <>
      {NavItem.map((item) => (
        <p key={item.name} className="transition-colors duration-300 dark:text-gray-300 dark:hover:text-blue-400 hover:underline hover:cursor-pointer hover:text-purple-400">
          {item.name}
        </p>
      ))}
    </>
  )
}

export default Links