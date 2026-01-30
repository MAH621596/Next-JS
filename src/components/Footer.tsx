export default function Footer() {
  return (
    <footer className="bg-black w-full flex flex-col gap-4 md:gap-[18px] items-start overflow-hidden pb-6 md:pb-8 lg:pb-[30px] pt-8 md:pt-12 lg:pt-20 xl:pt-25 px-5 md:px-8 lg:px-16 xl:px-25">
      <div className="w-full flex flex-col md:grid md:grid-cols-2 lg:grid lg:grid-cols-4 xl:flex xl:flex-row gap-8 md:gap-8 lg:gap-6 xl:gap-[30px] items-start overflow-hidden">
        <div className="w-full lg:w-full xl:w-[342px] flex flex-col gap-4 md:gap-6 lg:gap-[25px] items-start overflow-hidden">
          <div className="font-archivo font-normal text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5 text-white/75 w-full">
            <p>
              This is from the house looking down We are in the foothills
              between the Adirondacks and the Catskills The mountains need to be
              more reflective of green covered rolling hills Not Rocky Mountains
            </p>
          </div>
          <div className="w-full flex flex-col gap-3 md:gap-[15px] items-start">
            <div className="w-full flex gap-3 md:gap-[15px] items-center px-0 py-px">
              <span className="text-white text-base md:text-[20px] flex-shrink-0">
                <img
                  alt="arrow"
                  loading="lazy"
                  width="20"
                  height="20"
                  decoding="async"
                  data-nimg="1"
                  style={{ color: "transparent" }}
                  src="/images/envelope.svg"
                />
              </span>
              <a
                href="mailto:stephanie@marshalmountainresort.com"
                className="font-archivo font-normal text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5 text-white/75 flex-1 break-all"
              >
                <p>stephanie@marshalmountainresort.com</p>
              </a>
            </div>
            <div className="w-full flex gap-3 md:gap-[15px] items-center px-0 py-px">
              <span className="text-white text-base md:text-[20px] flex-shrink-0">
                <img
                  alt="arrow"
                  loading="lazy"
                  width="20"
                  height="20"
                  decoding="async"
                  data-nimg="1"
                  style={{ color: "transparent" }}
                  src="/images/phone.svg"
                />
              </span>
              <div className="flex-1 font-archivo font-normal text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5 text-white/75">
                <a
                  href="tel:+13158413095"
                  className="hover:text-white transition-colors"
                >
                  <p>‪+1 (315) 841-3095</p>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-full xl:flex-1 flex flex-col gap-4 md:gap-6 lg:gap-[25px] items-start overflow-hidden">
          <h3 className="font-oswald font-bold text-xl md:text-2xl lg:text-[25px] leading-tight md:leading-8 lg:leading-[35px] text-white w-full">
            Quick Links
          </h3>
          <div className="w-full flex flex-col gap-3 md:gap-[15px] items-start">
            <a
              className="transition-colors inline-flex items-center justify-center font-archivo text-white hover:text-white/75 w-full flex gap-3 md:gap-[15px] items-center px-0 py-px justify-start text-white/75 font-archivo text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5"
              href="/why-us"
            >
              <span className="text-white text-base md:text-[20px]">▸</span>
              <span>Why MMR</span>
            </a>
            <a
              className="transition-colors inline-flex items-center justify-center font-archivo text-white hover:text-white/75 w-full flex gap-3 md:gap-[15px] items-center px-0 py-px justify-start text-white/75 font-archivo text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5"
              href="/mountain-experience"
            >
              <span className="text-white text-base md:text-[20px]">▸</span>
              <span>Mountain Experience</span>
            </a>
            <a
              className="transition-colors inline-flex items-center justify-center font-archivo text-white hover:text-white/75 w-full flex gap-3 md:gap-[15px] items-center px-0 py-px justify-start text-white/75 font-archivo text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5"
              href="/ceremony-locations"
            >
              <span className="text-white text-base md:text-[20px]">▸</span>
              <span>Ceremony Locations</span>
            </a>
            <a
              className="transition-colors inline-flex items-center justify-center font-archivo text-white hover:text-white/75 w-full flex gap-3 md:gap-[15px] items-center px-0 py-px justify-start text-white/75 font-archivo text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5"
              href="/reception"
            >
              <span className="text-white text-base md:text-[20px]">▸</span>
              <span>Our Reception</span>
            </a>
            <a
              className="transition-colors inline-flex items-center justify-center font-archivo text-white hover:text-white/75 w-full flex gap-3 md:gap-[15px] items-center px-0 py-px justify-start text-white/75 font-archivo text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5"
              href="/pricing"
            >
              <span className="text-white text-base md:text-[20px]">▸</span>
              <span>Our Pricing</span>
            </a>
          </div>
        </div>
        <div className="w-full lg:w-full xl:flex-1 flex flex-col gap-4 md:gap-6 lg:gap-[25px] items-start overflow-hidden">
          <h3 className="font-oswald font-bold text-xl md:text-2xl lg:text-[25px] leading-tight md:leading-8 lg:leading-[35px] text-white w-full">
            Usefull Links
          </h3>
          <div className="w-full flex flex-col gap-3 md:gap-[15px] items-start">
            <a
              className="transition-colors inline-flex items-center justify-center font-archivo text-white hover:text-white/75 w-full flex gap-3 md:gap-[15px] items-center px-0 py-px justify-start text-white/75 font-archivo text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5"
              href="/privacy"
            >
              <span className="text-white text-base md:text-[20px]">▸</span>
              <span>Privacy Policy</span>
            </a>
            <a
              className="transition-colors inline-flex items-center justify-center font-archivo text-white hover:text-white/75 w-full flex gap-3 md:gap-[15px] items-center px-0 py-px justify-start text-white/75 font-archivo text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5"
              href="/disclaimer"
            >
              <span className="text-white text-base md:text-[20px]">▸</span>
              <span>Disclaimer</span>
            </a>
            <a
              className="transition-colors inline-flex items-center justify-center font-archivo text-white hover:text-white/75 w-full flex gap-3 md:gap-[15px] items-center px-0 py-px justify-start text-white/75 font-archivo text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5"
              href="/terms"
            >
              <span className="text-white text-base md:text-[20px]">▸</span>
              <span>Terms &amp; Condition</span>
            </a>
          </div>
        </div>
        <div className="w-full lg:w-full xl:w-[286px] flex flex-col gap-4 md:gap-6 lg:gap-[25px] items-start overflow-hidden md:col-span-2 lg:col-span-1">
          <h3 className="font-oswald font-bold text-xl md:text-2xl lg:text-[25px] leading-tight md:leading-8 lg:leading-[35px] text-white">
            Follow Us
          </h3>
          <p className="font-archivo font-normal text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5 text-white/75">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <div className="flex gap-3 md:gap-4 items-center text-white text-base md:text-[20px]">
            <a
              href="https://www.facebook.com/mkjfarm"
              className="text-white hover:text-white/75"
            >
              <img
                alt="arrow"
                loading="lazy"
                width="20"
                height="20"
                decoding="async"
                data-nimg="1"
                style={{ color: "transparent" }}
                src="/assets/icons/facebook.svg"
              />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/25 w-full flex items-start overflow-hidden pb-0 pt-6 md:pt-8 lg:pt-[30px] px-0">
        <div className="flex-1 font-oswald font-semibold text-xs md:text-sm text-center text-white uppercase tracking-[0.84px] leading-6">
          <p>Allright Reserved - MARSHALL MOUNTAIN RESORT</p>
        </div>
      </div>
    </footer>
  );
}
