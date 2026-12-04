import React from "react";
import TopLinks from "./topLinks";
import FooterSelectors from "./FooterSelectors";

const amazonLogo = "/footer/Amazon.png";

// // Footer Component //
const Footer: React.FC = () => {
  return (
    <footer className="flex flex-col text-white" id="navFooter">
      {/* Back to top */}
      <a
        href="#"
        className="w-full h-[60px] flex justify-center items-center bg-[var(--gray-light)] font-[500] text-lg leading-[100%]"
      >
        Back to Top
      </a>

      {/* Mid section */}
      <div className="mid w-full bg-[var(--gray-dark)]">
        {/* Top links */}
        <TopLinks />
        <hr className="text-[#4C4C4C]" />

        {/* Middle logo and dropdowns */}
        <div className="foot-middle p-5 max-w-[1024px] mx-auto flex flex-wrap justify-center items-center gap-5">
          {/* Logo */}
          <div className="logo">
            <img src={amazonLogo} alt="amazon logo" className="w-32" />
          </div>

          <FooterSelectors />
        </div>
      </div>

      {/* End section */}
      <div className="end w-full bg-[var(--black)] py-5 px-10">
        <div className="foot-more max-w-[1024px] mx-auto mb-10">
          <div className="row flex flex-col items-start gap-5">
            <ul className="flex gap-10 w-full justify-between sm:flex-nowrap flex-wrap">
              <li className="w-32">
                <a
                  href="#"
                  className="flex flex-col font-[500] text-sm hover:underline"
                >
                  <div>AbeBooks</div>
                  <span className="text-[#999] hover:underline font-[300]">
                    Books, art & collectibles
                  </span>
                </a>
              </li>
              <li className="w-32">
                <a
                  href="#"
                  className="flex flex-col font-[500] text-sm hover:underline"
                >
                  <div>Amazon Web Services</div>
                  <span className="text-[#999] hover:underline font-[300]">
                    Scalable Cloud Computing Services
                  </span>
                </a>
              </li>
              <li className="w-32">
                <a
                  href="#"
                  className="flex flex-col font-[500] text-sm hover:underline"
                >
                  <div>Audible</div>
                  <span className="text-[#999] hover:underline font-[300]">
                    Download Audio Books
                  </span>
                </a>
              </li>
              <li className="w-32">
                <a
                  href="#"
                  className="flex flex-col font-[500] text-sm hover:underline"
                >
                  <div>IMDb</div>
                  <span className="text-[#999] hover:underline font-[300]">
                    Movies, TV & Celebrities
                  </span>
                </a>
              </li>
            </ul>
            <ul className="flex gap-10 w-full justify-between sm:flex-nowrap flex-wrap">
              <li className="w-32">
                <a
                  href="#"
                  className="flex flex-col font-[500] text-sm hover:underline"
                >
                  <div>Shop bop</div>
                  <span className="text-[#999] hover:underline font-[300]">
                    Designer Fashion Brands
                  </span>
                </a>
              </li>
              <li className="w-32">
                <a
                  href="#"
                  className="flex flex-col font-[500] text-sm hover:underline"
                >
                  <div>Amazon Business</div>
                  <span className="text-[#999] hover:underline font-[300]">
                    Everything For Your Business
                  </span>
                </a>
              </li>
              <li className="w-32">
                <a
                  href="#"
                  className="flex flex-col font-[500] text-sm hover:underline"
                >
                  <div>Prime Now</div>
                  <span className="text-[#999] hover:underline font-[300]">
                    2-Hour Delivery on Everyday Items
                  </span>
                </a>
              </li>
              <li className="w-32">
                <a
                  href="#"
                  className="flex flex-col font-[500] text-sm hover:underline"
                >
                  <div>Amazon Prime Music</div>
                  <span className="text-[#999] font-[300] hover:underline">
                    100 million sings, ad-free Over 15 million podcast episodes
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot-bottom max-w-[1024px] mx-auto flex flex-col gap-2.5 text-white text-sm font-[400] items-center">
          <ul className="flex gap-5 flex-wrap justify-center">
            <li>Conditions of Use & Sale</li>
            <li>Privacy Notice</li>
            <li>Interest-Based Ads</li>
          </ul>
          <span>© 1996-2024, Amazon.com, Inc. or its affiliates</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
