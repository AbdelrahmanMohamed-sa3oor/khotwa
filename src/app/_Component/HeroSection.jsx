"use client";
import Image from "next/image";
import NewsLetter from "./NewsLetter";

export default function HeroSection() {
    return (
        <section className="bg-gradient-to-r from-purple-100 via-pink-100 to-purple-200 py-16">
            <div className=" mx-auto flex flex-col md:flex-row items-center px-6 md:px-12 lg:px-26 gap-8">
                {/* Left side */}
                <div className="flex-1 text-left">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-purple-800 leading-snug">
                        Stop Teaching Alone. <br />
                        <span className="text-purple-800">Start Growing Together.</span>
                    </h1>
                    <p className="mt-6 text-gray-600 text-lg">
                        Turn your online courses into a collaborative, personalized
                        learning experience that builds loyalty and drives success.
                    </p>

                    <ul className="mt-6 space-y-3 text-gray-700">
                        <li className="flex items-start">
                            <span className="text-purple-700 font-bold mr-2">✓</span>
                            Unite content and community.
                        </li>
                        <li className="flex items-start">
                            <span className="text-purple-700 font-bold mr-2">✓</span>
                            Add coaching and live Q&amp;As.
                        </li>
                        <li className="flex items-start">
                            <span className="text-purple-700 font-bold mr-2">✓</span>
                            Boost earnings with better learning.
                        </li>
                    </ul>

                    {/* Email form */}
                    <NewsLetter />
                   
                </div>

                {/* Right side */}
                <div className="flex-1 h-96 w-96 relative">
                    {/* Main image */}
                    <div className="rounded-3xl overflow-hidden shadow-lg">
                        <video
                            src="/hero.mp4"
                            autoPlay
                            muted
                            loop
                            className="object-cover w-full h-96"
                        />
                    </div>


                    {/* Top progress card */}
                    <div className="absolute top-4 left-4 bg-white shadow-md rounded-lg px-4 py-2 text-sm font-medium">
                        <p className="text-gray-700">Completed 5 of 10 lessons</p>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div className="bg-orange-400 h-2 rounded-full w-1/2"></div>
                        </div>
                    </div>

                    {/* Bottom stats card */}
                    <div className="absolute bottom-4 right-4 bg-white shadow-md rounded-xl px-6 py-4">
                        <p className="text-sm text-gray-500">Total time spent</p>
                        <p className="text-2xl font-bold text-gray-900">
                            17 hours <span className="text-green-600 text-sm">+16.00%</span>
                        </p>
                        <p className="text-sm text-gray-400 mt-2">This week</p>
                        <div className="flex gap-1 mt-2">
                            {[...Array(8)].map((_, i) => (
                                <div
                                    key={i}
                                    className={`h-8 w-6 rounded-lg ${i === 2 ? "bg-purple-600" : "bg-gray-200"
                                        }`}
                                ></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
