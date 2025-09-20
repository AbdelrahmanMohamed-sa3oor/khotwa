import Image from "next/image";
import HeroSection from "./_Component/HeroSection";
import TrustedBy from "./_Component/TrustedBy";
import CoursesSection from "./_Component/CoursesSection";
import JoinUsCard from "./_Component/JoinUs/JoinUsCard";
import FeaturesGrid from "./_Component/JoinUs/FeaturesGrid";
import NewsLetter from "./_Component/NewsLetter";
import Footer from "./_Component/Footer";
import Title from "./_Component/Title";
import ContactPage from "./_Component/ContactPage";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustedBy />
      <CoursesSection />
      <div className="my-20">
        <JoinUsCard
          title="Join Khotwa Today"
          subtitle="Unlock Your Potential with Khotwa"
          description="Sign up today to get access to courses, live sessions, mentorship and certificates."
          ctaText="Get Started"
          secondaryText="No credit card required • 14-day free trial"
        />
      </div>
      <FeaturesGrid />

      <div className=" w-full mx-auto mt-12">
        <div className="bg-purple-50 p-8  shadow text-center">
          <div className="mb-14">
      <ContactPage/>
          </div>
          <Title title={"Want to stay updated"} />
          <p className="text-gray-600 mb-6">
            Subscribe now and get notified whenever we release new courses, offers, or learning resources.
          </p>

          <div className="max-w-lg mx-auto">
            <NewsLetter />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
