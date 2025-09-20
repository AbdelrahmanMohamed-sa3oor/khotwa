import React from 'react'

const NewsLetter = () => {
    return (
        <>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-1">
                <input
                    type="email"
                    placeholder="Enter email address"
                    className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
                <button className="px-6 py-3 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 transition">
                    Start for free
                </button>
            </div>
        </>
    )
}

export default NewsLetter