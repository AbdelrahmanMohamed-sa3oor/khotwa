import React from 'react'
import NewsLetter from './NewsLetter'
import Links from './Links'
import SocialMedia from './SocialMedia'

const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-purple-700 via-purple-800 to-purple-900 font-sans text-white">
            <div className="container px-6 py-14 mx-auto">
                {/* Top Section */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    
                    {/* Newsletter */}
                    <div className="sm:col-span-2">
                        <h1 className="max-w-lg text-2xl font-bold xl:text-3xl">
                            Subscribe to our newsletter
                        </h1>
                        <p className="mt-2 text-gray-300">
                            Stay updated with new courses, features, and offers.
                        </p>
                        <div className="max-w-md mt-6">
                            <NewsLetter />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <p className="font-semibold">Quick Links</p>
                        <div className="flex flex-col items-start mt-4 space-y-2">
                            <Links />
                        </div>
                    </div>

                    {/* Industries */}
                    <div>
                        <p className="font-semibold">Industries</p>
                        <div className="flex flex-col items-start mt-4 space-y-2">
                            <p className="text-gray-300 hover:text-white hover:underline cursor-pointer">
                                Retail & E-Commerce
                            </p>
                            <p className="text-gray-300 hover:text-white hover:underline cursor-pointer">
                                Information Technology
                            </p>
                            <p className="text-gray-300 hover:text-white hover:underline cursor-pointer">
                                Finance & Insurance
                            </p>
                        </div>
                    </div>
                </div>

                {/* Divider */}


                {/* Bottom Section */}
                <div className="sm:flex sm:items-center sm:justify-between">
                    {/* App Badges */}
                    <div className="flex flex-1 gap-4 cursor-pointer">
                        <img
                            src="https://www.svgrepo.com/show/303139/google-play-badge-logo.svg"
                            width="130"
                            height="90"
                            alt="Google Play"
                        />
                        <img
                            src="https://www.svgrepo.com/show/303128/download-on-the-app-store-apple-logo.svg"
                            width="130"
                            height="90"
                            alt="App Store"
                        />
                    </div>

                    {/* Social Media */}
                    <SocialMedia    />
                    {/* <div className="flex gap-4 mt-6 sm:mt-0 cursor-pointer">
                        <img src="https://www.svgrepo.com/show/303114/facebook-3-logo.svg" width="28" height="28" alt="Facebook" />
                        <img src="https://www.svgrepo.com/show/303145/instagram-2-1-logo.svg" width="28" height="28" alt="Instagram" />
                        <img src="https://www.svgrepo.com/show/94698/github.svg" width="28" height="28" alt="GitHub" />
                        <img src="https://www.svgrepo.com/show/22037/path.svg" width="28" height="28" alt="Path" />
                        <img src="https://www.svgrepo.com/show/28145/linkedin.svg" width="28" height="28" alt="LinkedIn" />
                    </div> */}
                </div>

                {/* Copyright */}
                <p className=" text-sm text-gray-300 text-center">
                    © 2023 Your Company Inc. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer
    