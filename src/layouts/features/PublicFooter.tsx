// import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
// import specFooter from "../../../assets/icons/spec-footer.svg";
// import facebook from "../../../assets/icons/facebook.svg";
// import twtr from "../../../assets/icons/twtr.svg";
// import insta from "../../../assets/icons/insta.svg";
// import lnkdn from "../../../assets/icons/lnkdn.svg";

import { facebook, insta, lnkdn, specFooter, twtr } from "@/assets/images";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PublicFooter = () => {
  const navigate = useNavigate();
  return (
    <footer
      className="relative w-full rounded-t-4xl overflow-hidden bg-cover bg-center lg:min-h-[538px] md:min-h-[538px] min-h-[400px]"
      style={{
        backgroundImage: `url(${specFooter})`,
        backgroundRepeat: "no-repeat",
        height: "auto",
      }}
    >
      {/* Main content container */}
      <div className="max-w-7xl mx-auto px-5 lg:pt-36 md:pt-50 pt-24 flex flex-col lg:flex-row lg:items-center items-start gap-12">
        <div className="flex-1 lg:text-white md:text-white max-w-xl drop-shadow-md">
          <h2 className="lg:text-5xl text-4xl  bg-gradient-to-r from-[#C71692] to-[#FE582B] bg-clip-text text-transparent lg:text-white md:text-white font-bold leading-tight mb-6">
            Ready to Transform <br /> Your Clinic?
          </h2>
          <button
            className="bg-white text-gray-900 flex items-center gap-2 font-semibold rounded-full px-[16px] text-md py-[10px] shadow-md hover:bg-gray-100 transition"
            aria-label="Get Started"
            onClick={() => navigate("/login")}
          >
            Get Started <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Bottom bar with copyright and socials, placed above bottom */}
      <div className="absolute left-0 right-0 bottom-0 bg-[#FBF7FE] bg-opacity-80 backdrop-blur-sm py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-700 text-md font-medium text-center sm:text-left">
            © 2025 Spectrm. All rights reserved.
          </p>

          <div className="flex gap-4">
            <SocialIcon>
              <img src={facebook} alt="" />
            </SocialIcon>
            <SocialIcon>
              <img src={twtr} alt="" />
            </SocialIcon>
            <SocialIcon>
              <img src={insta} alt="" />
            </SocialIcon>
            <SocialIcon>
              <img src={lnkdn} alt="" />
            </SocialIcon>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;

const SocialIcon = ({ children }: { children: React.ReactNode }) => (
  <div className="flex h-9 w-9 items-center shadow shadow-[#00000026] justify-center rounded-full bg-white text-gray-700 transition hover:bg-gray-100 hover:text-black cursor-pointer">
    {children}
  </div>
);
