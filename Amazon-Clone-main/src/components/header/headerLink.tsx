import React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const HeaderLink = () => {
    return (
    <div className="w-full flex overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="shrink-0">
        <Link href="/store">
          <span className="text-sm cursor-pointer hover:underline whitespace-nowrap px-3">
            Amazon mini TV
          </span>
        </Link>
      </div>
      <div className="shrink-0">
        <Link href="/store">
          <span className="text-sm cursor-pointer hover:underline whitespace-nowrap px-3">
            Sell
          </span>
        </Link>
      </div>
      <div className="shrink-0">
        <span className="text-sm cursor-pointer hover:underline whitespace-nowrap px-3">
          <Link href="/store">Best Sellers</Link>{" "}
        </span>
      </div>
      <div className="shrink-0">
        <Link href="/store">
          <span className="text-sm cursor-pointer hover:underline whitespace-nowrap px-3">
            Today&apos;s Deals
          </span>
        </Link>
      </div>
      <div className="shrink-0">
        <Link href="/store">
          <span className="text-sm cursor-pointer hover:underline whitespace-nowrap px-3">
            Mobiles
          </span>
        </Link>
      </div>
      <div className="shrink-0">
        <Link href="/store">
          <span className="text-sm cursor-pointer hover:underline whitespace-nowrap px-3">
            Customer Service
          </span>
        </Link>
      </div>

      {/* Prime with dropdown */}
      <div className="shrink-0">
        <Link href="/store">
          <div className="flex items-center space-x-1 cursor-pointer hover:underline px-3">
            <span className="text-sm whitespace-nowrap">Prime</span>
            <ChevronDown
              className="text-white text-xs"
              suppressHydrationWarning
            />
          </div>
        </Link>
      </div>

      <div className="shrink-0">
        <Link href="/store">
          <span className="text-sm cursor-pointer hover:underline whitespace-nowrap px-3">
            Electronics
          </span>
        </Link>
      </div>
      <div className="shrink-0">
        <Link href="/store">
          <span className="text-sm cursor-pointer hover:underline whitespace-nowrap px-3">
            Fashion
          </span>
        </Link>
      </div>
      <div className="shrink-0">
        <Link href="/store">
          <span className="text-sm cursor-pointer hover:underline whitespace-nowrap px-3">
            New Releases
          </span>
        </Link>
      </div>
      <div className="shrink-0">
        <Link href="/store">
          <span className="text-sm cursor-pointer hover:underline whitespace-nowrap px-3">
            Home & Kitchen
          </span>
        </Link>
      </div>
      <div className="shrink-0">
        <Link href="/store">
          <span className="text-sm cursor-pointer hover:underline whitespace-nowrap px-3">
            Amazon Pay
          </span>
        </Link>
      </div>
    </div>
  );
};

export default HeaderLink;
