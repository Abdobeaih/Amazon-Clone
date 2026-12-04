"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";

export default function HeroSwiper() {
  return (
    <div
      className="w-full "
      suppressHydrationWarning
      style={{ "--swiper-navigation-color": "#131921" } as React.CSSProperties}
    >
      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: false }}
        loop={true}
        autoplay={{ delay: 3000 }}
        className="producSlider"
      >
        <SwiperSlide>
          <div className="relative h-[300px] md:h-[450px] lg:h-[550px] w-full">
            <Image
              src="/images/mainsliderimg.png"
              alt="Slide 1"
              className="rounded-lg"
              fill
              priority
              style={{ objectFit: "cover" }}
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative h-[300px] md:h-[450px] lg:h-[550px] w-full">
            <Image
              src="/images/slide-2.webp"
              alt="Slide 2"
              className="rounded-lg"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative h-[300px] md:h-[450px] lg:h-[550px] w-full">
            <Image
              src="/images/2.jpg"
              alt="Slide 3"
              className="rounded-lg"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative h-[300px] md:h-[450px] lg:h-[550px] w-full">
            <Image
              src="/images/3.jpg"
              alt="Slide 4"
              className="rounded-lg"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative h-[300px] md:h-[450px] lg:h-[550px] w-full">
            <Image
              src="/images/4.jpg"
              alt="Slide 5"
              className="rounded-lg"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative h-[300px] md:h-[450px] lg:h-[550px] w-full">
            <Image
              src="/images/5.jpg"
              alt="Slide 6"
              className="rounded-lg"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
