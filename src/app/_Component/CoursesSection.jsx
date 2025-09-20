"use client";
import Image from "next/image";
import Title from "./Title";

export default function CoursesSection() {
  const courses = [
    {
      id: 1,
      title: "Programming Basics",
      description: "Start your journey in learning programming from scratch in a simple way.",
      image: "/progreming2.png",
      price: "Free",
      instructor: "Ahmed Ali",
      instructorImage: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 2,
      title: "UI/UX Design",
      description: "Learn how to design professional user interfaces with UI/UX tools.",
      image: "/uiux.png",
      price: "299 EGP",
      instructor: "Sara Mohamed",
      instructorImage: "https://randomuser.me/api/portraits/women/44.jpg",
    },
     {
      id: 6,
      title: "Artificial Intelligence",
      description: "Understand AI fundamentals and practical applications.",
      image: "/Ai.png",
      price: "499 EGP",
      instructor: "Nourhan Adel",
      instructorImage: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 3,
      title: "Digital Marketing",
      description: "Gain online marketing skills to grow your business.",
      image: "/dddd.png",
      price: "199 EGP",
      instructor: "Mohamed Khaled",
      instructorImage: "https://randomuser.me/api/portraits/men/41.jpg",
    },
    {
      id: 4,
      title: "Artificial Intelligence",
      description: "Understand AI fundamentals and practical applications.",
      image: "/Ai.png",
      price: "499 EGP",
      instructor: "Nourhan Adel",
      instructorImage: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 9,
      title: "Digital Marketing",
      description: "Gain online marketing skills to grow your business.",
      image: "/dddd.png",
      price: "199 EGP",
      instructor: "Mohamed Khaled",
      instructorImage: "https://randomuser.me/api/portraits/men/41.jpg",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">
        <Title title="Some of the available courses"  />

        {/* Grid of Courses */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group relative h-[30rem] w-full flex flex-col justify-between overflow-hidden rounded-xl bg-white text-center shadow-lg"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${course.image})` }}
              >
                <div className=" absolute inset-0 bg-gradient-to-t from-black/50 via-black/10"></div>
                <div className=" absolute inset-0 bg-gradient-to-b from-black/50 via-black/40"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 flex flex-col justify-center ">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {course.title}
                </h3>
                <p className="text-gray-200 text-sm mb-4">
                  {course.description}
                </p>
              
              </div>

              {/* Instructor Info at the bottom */}
              <div className="relative z-10 flex flex-col items-center pb-6">
                <Image
                  src={course.instructorImage}
                  alt={course.instructor}
                  width={65}
                  height={65}
                  className="rounded-full border-2 border-white object-cover"
                />
                <h5 className="mt-3 text-lg font-semibold text-gray-200">
                  {course.instructor}
                </h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
