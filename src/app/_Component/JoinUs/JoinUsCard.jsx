"use client";
import React from "react";
import GetStarted from "../GetStarted";

export default function JoinUsCard({
    title = "Join Us",
    subtitle = "Become part of our learning community",
    description = "Sign up today to get access to courses, live sessions, mentorship and certificates.",
    ctaText = "Get Started",
    secondaryText = "No credit card required • 14-day free trial",
}) {
    const features = [
        "Access to 100+ professional courses",
        "Live mentorship sessions",
        "Recognized certificates",
        "Community support & networking",
        "Affordable pricing plans",
    ];

    return (
        <section className="bg-white rounded-2xl shadow-xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-10">
                {/* Left Section */}
                <div className="flex-1 text-left">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-purple-800">
                        {title}
                    </h2>
                    <p className="mt-2 text-xl font-medium text-gray-700">{subtitle}</p>
                    <p className="mt-4 text-gray-600">{description}</p>

                    {/* Features List */}
                    <ul className="mt-6 space-y-3">
                        {features.map((feature, idx) => (
                            <li
                                key={idx}
                                className="flex items-start gap-2 text-gray-700"
                            >
                                <span className="text-purple-600 text-lg">✓</span>
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>

                    {/* CTA Buttons */}
                    <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <GetStarted x={3} y={7}/>

                        <button
                            type="button"
                            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-transparent border border-gray-200 text-gray-700 hover:bg-gray-50 transition text-lg"
                        >
                            Contact Sales
                        </button>
                    </div>

                    <p className="mt-4 text-sm text-gray-400">{secondaryText}</p>
                </div>

                {/* Right Section */}
                <div className="w-full md:w-60">
                    <div className="bg-gradient-to-tr from-purple-50 to-white rounded-xl p-6 text-center shadow-sm">
                        <div className="text-3xl font-bold text-gray-900">13,000+</div>
                        <div className="text-sm text-gray-500">Organizations</div>
                        <div className="mt-3 text-sm text-gray-600">
                            Trusted by global teams
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
