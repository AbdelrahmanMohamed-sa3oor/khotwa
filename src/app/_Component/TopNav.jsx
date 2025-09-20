import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import SocialMedia from "./SocialMedia";

export default function TopNav() {
  return (
    <div className="bg-gray-800 text-white text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-4 py-2 space-y-2 md:space-y-0">
        
        {/* اليسار: التليفون والايميل */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <FaPhoneAlt className="text-white" />
            <span>+201292921020</span>
          </div>
          <div className="flex items-center space-x-2">
            <FaEnvelope className="text-white" />
            <span>Business@gmail.net</span>
          </div>
        </div>

        {/* اليمين: السوشيال ميديا */}
        <div>
            <SocialMedia    />
        </div>
       
      </div>
    </div>
  );
}
