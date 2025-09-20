import React from "react";


const GetStarted = ({x,y}) => {
    return (
        <button
            type="button"
            className={`inline-flex cursor-pointer items-center justify-center  py-${x} px-${y} rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 transition text-lg`}
        >
            Get Started
        </button>
    );
};

export default GetStarted;
