"use client";
import Image from "next/image";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form); // هنا تحط اللوجيك بتاع الإرسال
  };

  return (
    <section className="min-h-screen flex items-center justify-center rounded-2xl bg-white px-6 py-12">
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl w-full">
        
        {/* الصورة */}
        <div className="flex justify-center    items-center ">
          <Image
            src="/student.jpg" // حط الصورة عندك في public
            alt="Girl with laptop"
            width={400}
            height={500}
            className="object-contain mb-18"
          />
        </div>

        {/* الفورم */}
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-600 mb-6">
            We're here to help, whether you have a question about our services or
            you're ready to start your next software project.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
              <input
                type="text"
                name="name"
                placeholder="Write your name here"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none"
              />
              <input
                type="email"
                name="email"
                placeholder="Write an email here"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder="Write your subject here"
              value={form.subject}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none"
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Write your message here..."
              value={form.message}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-red-500 outline-none"
            />

            <button
              type="submit"
              className="flex justify-self-end items-center justify-center gap-2 rounded-md border border-purple-600 px-6 py-3 text-purple-600 font-medium hover:bg-purple-600 hover:text-white transition-all"
            >
              Send <span className="font-bold text-lg">&gt;</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
