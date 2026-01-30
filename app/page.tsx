"use client";
import { motion } from "framer-motion";
import { container, item } from "@/lib/motion";

export default function Home() {
  return (
    <main className="bg-white flex flex-col items-start w-full">
      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="bg-black relative w-full h-screen lg:h-auto flex flex-col items-center lg:items-start justify-center overflow-hidden px-5 md:px-8 lg:px-0 lg:gap-25 lg:pb-25 lg:pt-[200px]"
      >
        <div className="absolute inset-0 z-0">
          <video
            src="/videos/hero_video.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          ></video>

          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden z-10">
          <div className="flex-1 flex flex-row items-center justify-center self-stretch">
            <div className="flex-1 flex flex-col h-full items-center justify-center min-h-0 min-w-0">
              <div className="w-full">
                <div className="flex flex-col items-center justify-center">
                  <motion.div
                    variants={item}
                    className="whitespace-pre-wrap w-full"
                  >
                    <h1 className="font-oswald font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[60px] leading-tight md:leading-[1.3] lg:leading-[78px] text-white text-center capitalize mb-0">
                      Adventure Lives at
                    </h1>
                    <h1 className="font-oswald font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[60px] leading-tight md:leading-[1.3] lg:leading-[78px] text-white text-center capitalize">
                      the Center of New York
                    </h1>
                  </motion.div>
                  <motion.p
                    variants={item}
                    className="font-archivo font-normal text-sm sm:text-base md:text-[17px] leading-relaxed md:leading-6.5 my-4 md:my-6 text-white/75 text-center whitespace-pre-wrap max-w-xl md:max-w-2xl lg:max-w-3xl"
                  >
                    Where the mountain is alive — and everything runs on pure
                    electric fun.
                  </motion.p>
                  <motion.a
                    variants={item}
                    className="transition-colors inline-flex items-center justify-center bg-[#5e8591] px-3 font-oswald font-semibold text-sm text-white uppercase tracking-[0.84px] leading-6 hover:bg-[#4a6970] px-4 py-2 md:px-5 md:py-2.5 lg:px-3 lg:py-[7px] text-sm md:text-base"
                    href="/mountain-experience"
                  >
                    Explore the Mountain
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="bg-white w-full flex flex-col gap-8 md:gap-10 lg:gap-9 xl:gap-[45px] items-center overflow-hidden p-5 md:p-12 lg:p-16 xl:p-25"
      >
        <motion.div
          variants={item}
          className="w-full flex items-center justify-center px-4 md:px-8 lg:px-0"
        >
          <motion.div
            variants={item}
            className="max-w-[1240px] w-full flex flex-col items-center overflow-hidden"
          >
            <motion.div
              variants={item}
              className="font-oswald font-bold text-2xl md:text-3xl lg:text-[45px] leading-tight md:leading-snug lg:leading-14.75 text-[#333] text-center capitalize w-full whitespace-normal lg:whitespace-pre-wrap"
            >
              <p className="mb-0">Epic Weddings for Couples</p>
              <p>Who Want MORE</p>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.p
          variants={item}
          className="font-archivo font-normal text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5 text-[#868686] text-center w-full px-4 md:px-8 lg:px-0 whitespace-normal lg:whitespace-pre-wrap"
        >
          Experience the magic of mountain weddings where every moment creates
          lasting memories and deep emotional connections.
        </motion.p>
        <motion.div
          variants={item}
          className="w-full max-w-[1106px] flex flex-col items-center justify-center px-4 md:px-8 lg:px-0"
        >
          <div className="flex flex-col md:flex-row gap-6 md:gap-6 lg:gap-[30px] items-stretch w-full">
            <motion.div
              variants={item}
              className="relative w-full md:w-1/3 h-[350px] md:h-[433px] flex flex-col items-start justify-center overflow-hidden p-6 md:p-[35px]
              transform transition-transform duration-300 hover:scale-102"
            >
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    alt="Mountain Lawn Ceremony"
                    loading="lazy"
                    decoding="async"
                    data-nimg="fill"
                    className="object-cover"
                    style={{
                      position: "absolute",
                      height: "100%",
                      width: "100%",
                      left: "0",
                      top: "0",
                      right: "0",
                      bottom: "0",
                      color: "transparent",
                    }}
                    src="/images/mountain.avif"
                  />
                </div>
                <div className="absolute inset-0 bg-black/60"></div>
              </div>
              <div className="relative flex flex-col gap-2.5 items-center w-full whitespace-normal z-10">
                <h3 className="font-oswald font-bold text-xl md:text-[25px] leading-tight md:leading-[35px] text-white w-full">
                  Ceremony on the Mountain Lawn
                </h3>
                <p className="font-archivo font-normal text-sm md:text-[17px] leading-relaxed md:leading-6.5 text-white/75 w-full">
                  Exchange vows amidst breathtaking mountain views that will
                  forever touch your hearts.
                </p>
              </div>
            </motion.div>
            <motion.div
              variants={item}
              className="relative w-full md:w-1/3 h-[350px] md:h-[433px] flex flex-col items-start justify-center overflow-hidden p-6 md:p-[35px]
              transform transition-transform duration-300 hover:scale-102"
            >
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    alt="Elegant Barn Reception"
                    loading="lazy"
                    decoding="async"
                    data-nimg="fill"
                    className="object-cover"
                    style={{
                      position: "absolute",
                      height: "100%",
                      width: "100%",
                      left: "0",
                      top: "0",
                      right: "0",
                      bottom: "0",
                      color: "transparent",
                    }}
                    src="/images/barn.webp"
                  />
                </div>
                <div className="absolute inset-0 bg-black/60"></div>
              </div>
              <div className="relative flex flex-col gap-2.5 items-center w-full whitespace-normal z-10">
                <h3 className="font-oswald font-bold text-xl md:text-[25px] leading-tight md:leading-[35px] text-white w-full">
                  Receptions in The Marshall Barn
                </h3>
                <p className="font-archivo font-normal text-sm md:text-[17px] leading-relaxed md:leading-6.5 text-white/75 w-full">
                  Intimate celebrations filled with warmth, laughter, and
                  unforgettable memories.
                </p>
              </div>
            </motion.div>
            <motion.div
              variants={item}
              className="relative w-full md:w-1/3 h-[350px] md:h-[433px] flex flex-col items-start justify-center overflow-hidden p-6 md:p-[35px]
              transform transition-transform duration-300 hover:scale-102"
            >
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    alt="Complete Wedding Experience"
                    loading="lazy"
                    decoding="async"
                    data-nimg="fill"
                    className="object-cover"
                    style={{
                      position: "absolute",
                      height: "100%",
                      width: "100%",
                      left: "0",
                      top: "0",
                      right: "0",
                      bottom: "0",
                      color: "transparent",
                    }}
                    src="/images/experience.webp"
                  />
                </div>
                <div className="absolute inset-0 bg-black/60"></div>
              </div>
              <div className="relative flex flex-col gap-2.5 items-center w-full whitespace-normal z-10">
                <h3 className="font-oswald font-bold text-xl md:text-[25px] leading-tight md:leading-[35px] text-white w-full">
                  Complete Wedding Experience
                </h3>
                <p className="font-archivo font-normal text-sm md:text-[17px] leading-relaxed md:leading-6.5 text-white/75 w-full">
                  Create lifelong memories with your loved ones in this magical
                  mountain setting.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
        <motion.div variants={item} tabIndex={0}>
          <motion.a
            variants={item}
            className="transition-colors inline-flex items-center justify-center bg-[#5e8591] px-3 font-oswald font-semibold text-sm text-white uppercase tracking-[0.84px] leading-6 hover:bg-[#4a6970] px-4 py-2 md:px-5 md:py-2.5 lg:px-3 lg:py-[7px] text-sm md:text-base"
            href="/contact"
          >
            Schedule a Tour
          </motion.a>
        </motion.div>
      </motion.section>

      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="bg-white w-full flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-10 xl:gap-[60px] items-start overflow-hidden pb-12 md:pb-16 lg:pb-20 xl:pb-25 pt-8 md:pt-10 lg:pt-12.5 px-5 md:px-8 lg:px-16 xl:px-25"
      >
        <motion.div
          variants={item}
          className="w-full lg:flex-1 flex flex-col gap-6 md:gap-8 lg:gap-[35px] items-start justify-center min-h-0 min-w-0 overflow-hidden"
        >
          <motion.div
            variants={item}
            className="flex flex-col gap-4 md:gap-5 items-start"
          >
            <motion.h2
              variants={item}
              className="font-oswald font-bold text-2xl md:text-3xl lg:text-[45px] leading-tight md:leading-snug lg:leading-14.75 text-[#333] capitalize w-full"
            >
              Stay Together. Play Together. Recharge Together.
            </motion.h2>
            <motion.div
              variants={item}
              className="font-archivo font-normal text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5 text-[#6e6e6e] w-full"
            >
              <motion.p variants={item} className="font-bold mb-3">
                Our newly updated Farmhouse sleeps up to 23 guests with:
              </motion.p>
              <motion.p variants={item} className="mb-3">
                • Game room (pool + bar)
              </motion.p>
              <motion.p variants={item} className="mb-3">
                • Full kitchen &amp; gathering spaces
              </motion.p>
              <motion.p variants={item} className="mb-3">
                • Coming soon: The Dude Den — the ultimate hangout zone
              </motion.p>
              <motion.p variants={item} className="mb-3">
                • Outdoor fire pit
              </motion.p>
              <motion.p variants={item} className="mb-3">
                • Mountain views
              </motion.p>
              <motion.p variants={item} className="mb-3">
                • Dog-friendly accommodations
              </motion.p>
              <motion.p variants={item} className="font-bold mb-3">
                Perfect for:
              </motion.p>
              <motion.p variants={item} className="mb-3">
                • wedding parties,
              </motion.p>
              <motion.p variants={item} className="mb-3">
                • corporate retreats,
              </motion.p>
              <motion.p variants={item} className="mb-3">
                • family gatherings,
              </motion.p>
              <motion.p variants={item}>
                • bachelor/bachelorette groups.
              </motion.p>
            </motion.div>
          </motion.div>
          <div tabIndex={0}>
            <motion.a
              variants={item}
              className="transition-colors inline-flex items-center justify-center bg-[#5e8591] px-3 font-oswald font-semibold text-sm text-white uppercase tracking-[0.84px] leading-6 hover:bg-[#4a6970] px-4 py-2 md:px-5 md:py-2.5 lg:px-3 lg:py-[7px] text-sm md:text-base"
              href="/ceremony-locations"
            >
              Explore the Farmhouse
            </motion.a>
          </div>
        </motion.div>
        <motion.div
          variants={item}
          className="w-full lg:flex-1 flex flex-col items-start justify-center min-h-0 min-w-0 lg:pl-[120px] relative h-96 md:h-[500px] lg:h-auto lg:self-stretch"
        >
          <motion.div
            variants={item}
            className="flex-1 min-h-0 min-w-0 w-full relative transform transition-transform duration-300 hover:scale-102"
          >
            <img
              alt="Farmhouse exterior"
              loading="lazy"
              decoding="async"
              data-nimg="fill"
              className="object-cover"
              style={{
                position: "absolute",
                height: "100%",
                width: "100%",
                left: "0",
                top: "0",
                right: "0",
                bottom: "0",
                color: "transparent",
              }}
              src="/images/farmhouse-main.jpg"
            />
          </motion.div>
          <motion.div
            variants={item}
            className="absolute border-4 md:border-8 lg:border-[12px] border-solid border-white h-48 md:h-72 lg:h-[398px] left-0 shadow-[0px_10px_25px_0px_rgba(0,0,0,0.07)] top-1/2 -translate-y-1/2 w-40 md:w-56 lg:w-[280px] transform transition-transform duration-300 hover:scale-103 hover:rotate-1"
          >
            <motion.div
              variants={item}
              className="absolute inset-0 overflow-hidden pointer-events-none"
            >
              <img
                alt="Farmhouse interior"
                loading="lazy"
                decoding="async"
                data-nimg="fill"
                className="object-cover"
                style={{
                  position: "absolute",
                  height: "100%",
                  width: "100%",
                  left: "0",
                  top: "0",
                  right: "0",
                  bottom: "0",
                  color: "transparent",
                }}
                src="/images/farmhouse-small.avif"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="bg-white w-full flex flex-col gap-8 md:gap-12 lg:gap-15 items-start overflow-hidden pb-12 md:pb-16 lg:pb-25 pt-6 md:pt-8 lg:pt-[31px] px-5 md:px-8 lg:px-25"
      >
        <motion.div
          variants={item}
          className="w-full max-w-[720px] flex flex-col gap-4 md:gap-5 items-center justify-center mx-auto overflow-hidden text-center whitespace-normal lg:whitespace-pre-wrap"
        >
          <motion.h2
            variants={item}
            className="font-oswald font-bold text-2xl md:text-3xl lg:text-[45px] leading-tight md:leading-snug lg:leading-14.75 text-[#333] capitalize w-full"
          >
            Corporate Retreats Don't Have to Be Boring.
          </motion.h2>
          <motion.p
            variants={item}
            className="font-archivo font-normal text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5 text-[#6e6e6e] w-full"
          >
            At Marshall Mountain, teams reconnect by moving together — on
            trails, around fire pits, and away from conference rooms.
          </motion.p>
        </motion.div>
        <motion.div
          variants={item}
          className="w-full flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-15 min-h-[400px] lg:h-133.75 items-start"
        >
          <motion.div
            variants={item}
            className="w-full lg:flex-1 xl:w-[557px] h-64 md:h-96 lg:h-full flex flex-col items-start justify-center"
          >
            <motion.div
              variants={item}
              className="flex-1 min-h-0 min-w-0 w-full relative transform transition-transform duration-300 hover:scale-102"
            >
              <motion.div
                variants={item}
                className="absolute inset-0 overflow-hidden pointer-events-none"
              >
                <img
                  alt="Corporate retreat activities"
                  loading="lazy"
                  decoding="async"
                  data-nimg="fill"
                  className="object-cover"
                  style={{
                    position: "absolute",
                    height: "100%",
                    width: "100%",
                    left: "0",
                    top: "0",
                    right: "0",
                    bottom: "0",
                    color: "transparent",
                  }}
                  src="/images/team.avif"
                />
              </motion.div>
            </motion.div>
          </motion.div>
          <motion.div
            variants={item}
            className="w-full lg:w-auto xl:w-[283px] flex flex-col gap-6 md:gap-8 lg:gap-[35px] items-start justify-center overflow-hidden"
          >
            <motion.div
              variants={item}
              className="w-full xl:w-[319px] flex flex-col items-start"
            >
              <motion.div
                variants={item}
                className="font-archivo font-normal text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5 text-[#6e6e6e] w-full xl:w-[272px] whitespace-normal xl:whitespace-pre-wrap"
              >
                <motion.p variants={item} className="mb-3">
                  Here, teams actually connect, because they move, sweat, laugh,
                  and push limits together.
                </motion.p>
                <motion.p variants={item} className="font-bold mb-3">
                  Perfect for:
                </motion.p>
                <motion.p variants={item} className="mb-3">
                  • small &amp; mid-size teams
                </motion.p>
                <motion.p variants={item} className="mb-3">
                  • leadership groups
                </motion.p>
                <motion.p variants={item} className="mb-3">
                  • alumni gatherings
                </motion.p>
                <motion.p variants={item} className="mb-3">
                  • sports teams
                </motion.p>
                <motion.p variants={item}>• family corporate visits</motion.p>
              </motion.div>
            </motion.div>
            <motion.div tabIndex={0}>
              <a
                className="transition-colors inline-flex items-center justify-center bg-[#5e8591] px-3 font-oswald font-semibold text-sm text-white uppercase tracking-[0.84px] leading-6 hover:bg-[#4a6970] px-4 py-2 md:px-5 md:py-2.5 lg:px-3 lg:py-[7px] text-sm md:text-base w-full md:w-auto"
                href="/contact"
              >
                Plan a Corporate Retreat
              </a>
            </motion.div>
          </motion.div>
          <motion.div
            variants={item}
            className="font-archivo font-normal text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5 text-[#6e6e6e] w-full lg:w-auto xl:w-[272px] whitespace-normal xl:whitespace-pre-wrap"
          >
            <motion.p variants={item} className="font-bold mb-3">
              Activities include:
            </motion.p>
            <motion.p variants={item} className="mb-3">
              • HOH trust-building games
            </motion.p>
            <motion.p variants={item} className="mb-3">
              • Mud-run challenges
            </motion.p>
            <motion.p variants={item} className="mb-3">
              • UTV hill climbs
            </motion.p>
            <motion.p variants={item} className="mb-3">
              • Mountain bike flow lines
            </motion.p>
            <motion.p variants={item} className="mb-3">
              • Barn workshops
            </motion.p>
            <motion.p variants={item} className="mb-3">
              • Dude Den breakouts
            </motion.p>
            <motion.p variants={item}>• Firepit strategy nights</motion.p>
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative bg-[#5e8591] w-full flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-10 xl:gap-[60px] items-center justify-center overflow-hidden px-5 md:px-12 lg:px-20 xl:px-[170px] py-8 md:py-12 lg:py-12 xl:py-[60px]">
        <motion.div variants={item} className="w-full lg:flex-1 flex flex-col gap-4 md:gap-6 items-start">
          <motion.h2 variants={item} className="font-bold text-2xl md:text-3xl lg:text-[40px] leading-tight md:leading-snug lg:leading-[48px] text-white w-full whitespace-normal lg:whitespace-pre-wrap">A Mountain Full of Shared Memories</motion.h2>
          <motion.p variants={item} className="font-normal text-sm md:text-base leading-relaxed md:leading-6 text-white w-full whitespace-normal lg:whitespace-pre-wrap">Birthdays. Kids camps. Teen adventures. Weddings with kid zones. Family
            weekends powered by motion and imagination.</motion.p>
          <motion.div tabIndex={0}><a
            className="transition-colors inline-flex items-center justify-center bg-black px-3 py-3 font-oswald font-semibold text-sm text-white uppercase tracking-[0.84px] leading-6 hover:bg-gray-800 rounded-lg w-full md:w-[240px]"
            href="/ceremony-locations">Explore Family Experiences</a></motion.div>
        </motion.div>
        <motion.div variants={item} className="w-full lg:flex-1 h-64 md:h-80 lg:h-[400px] flex items-start overflow-hidden">
          <motion.div variants={item} className="flex-1 h-full relative"><img alt="Family memories" loading="lazy"
            decoding="async" data-nimg="fill" className="object-cover"
            style={{
              position: "absolute",
              height: "100%",
              width: "100%",
              left: "0",
              top: "0",
              right: "0",
              bottom: "0",
              color: "transparent",
            }}
            src="/images/memory.avif" /></motion.div>
        </motion.div>
        <motion.div variants={item} className="absolute bottom-0 left-0 right-0 h-0">
          <motion.div variants={item} className="absolute inset-x-0 -inset-y-px"><img alt="" loading="lazy" decoding="async" data-nimg="fill"
            className="object-cover"
            style={{
              position: "absolute",
              height: "100%",
              width: "100%",
              left: "0",
              top: "0",
              right: "0",
              bottom: "0",
              color: "transparent",
            }}
            src="/assets/images/wave-divider-1.svg" /></motion.div>
        </motion.div>
      </motion.section>

      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative w-full flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-10 xl:gap-[60px] min-h-[400px] lg:min-h-[500px] xl:h-[575px] items-center justify-center overflow-hidden px-5 md:px-12 lg:px-20 xl:px-[170px] py-8 md:py-12 lg:py-12 xl:py-0">
        <motion.div variants={item}
          className="w-full lg:flex-1 flex flex-col gap-4 md:gap-6 items-start whitespace-normal lg:whitespace-pre-wrap">
          <motion.h2 variants={item}
            className="font-bold text-2xl md:text-3xl lg:text-[40px] leading-tight md:leading-snug lg:leading-[48px] text-[#333] w-full">
            Designed for Generational Play — From Kids to Grandparents</motion.h2>
          <motion.p variants={item}
            className="font-normal text-sm md:text-base leading-relaxed md:leading-6 text-black w-full">Explore a range
            of activities perfect for all ages.</motion.p>
        </motion.div>
        <motion.div variants={item}
          className="w-full lg:flex-1 flex flex-col gap-6 md:gap-8 lg:gap-10 items-center justify-center px-0 py-5">
          <motion.div variants={item} className="w-full flex items-center transform transition-transform duration-300 hover:-translate-y-[5px]
            hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)]">
            <motion.div variants={item}
              className="flex-1 border border-black/10 flex flex-col md:flex-row gap-3 md:gap-4 items-start justify-center p-4 rounded-md">
              <motion.div variants={item}
                className="w-20 h-20 md:w-25 md:h-25 flex items-start overflow-hidden flex-shrink-0">
                <div className="w-full h-full relative">
                  <img alt="Family Adventures" loading="lazy" decoding="async"
                    data-nimg="fill" className="object-cover" style={{
                      position: "absolute", height: "100%",
                      width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent",
                    }}
                    src="/images/family-1.jpg" /></div>
              </motion.div>
              <motion.div variants={item}
                className="flex-1 flex flex-col gap-2 items-start text-black whitespace-normal">
                <motion.h3 variants={item}
                  className="font-medium text-lg md:text-[20px] leading-tight md:leading-7 w-full">Family
                  Adventures</motion.h3>
                <motion.p variants={item}
                  className="font-normal text-sm md:text-base leading-relaxed md:leading-6 w-full">Enjoy a variety
                  of activities that engage the entire
                  family.</motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
          <motion.div variants={item} className="w-full flex items-center transform transition-transform duration-300 hover:-translate-y-[5px]
            hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)]">
            <motion.div variants={item}
              className="flex-1 border border-black/10 flex flex-col md:flex-row gap-3 md:gap-4 items-start justify-center p-4 rounded-md">
              <motion.div variants={item}
                className="w-20 h-20 md:w-25 md:h-25 flex items-start overflow-hidden flex-shrink-0">
                <motion.div variants={item} className="w-full h-full relative">
                  <img alt="Kids Camps" loading="lazy"
                    decoding="async" data-nimg="fill" className="object-cover" style={{
                      position: "absolute",
                      height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0",
                      color: "transparent",
                    }} src="/images/family-2.avif" /></motion.div>
              </motion.div>
              <motion.div variants={item}
                className="flex-1 flex flex-col gap-2 items-start text-black whitespace-normal">
                <motion.h3 variants={item}
                  className="font-medium text-lg md:text-[20px] leading-tight md:leading-7 w-full">Kids Camps
                </motion.h3>
                <motion.p variants={item}
                  className="font-normal text-sm md:text-base leading-relaxed md:leading-6 w-full">Safe
                  exploration and learning opportunities for your little
                  ones.</motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
          <motion.div variants={item} className="w-full flex items-center transform transition-transform duration-300 hover:-translate-y-[5px]
            hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)]">
            <motion.div variants={item}
              className="flex-1 border border-black/10 flex flex-col md:flex-row gap-3 md:gap-4 items-start justify-center p-4 rounded-md">
              <motion.div variants={item}
                className="w-20 h-20 md:w-25 md:h-25 flex items-start overflow-hidden flex-shrink-0">
                <motion.div variants={item} className="w-full h-full relative">
                  <img alt="Vibrant Events"
                    loading="lazy" decoding="async" data-nimg="fill" className="object-cover" style={{
                      position: "absolute", height: "100%", width: "100%", left: "0", top: "0", right: "0",
                      bottom: "0", color: "transparent",
                    }} src="/images/family-3.jpg" />
                </motion.div>
              </motion.div>
              <motion.div variants={item}
                className="flex-1 flex flex-col gap-2 items-start text-black whitespace-normal">
                <motion.h3 variants={item}
                  className="font-medium text-lg md:text-[20px] leading-tight md:leading-7 w-full">Vibrant Events
                </motion.h3>
                <motion.p variants={item}
                  className="font-normal text-sm md:text-base leading-relaxed md:leading-6 w-full">Engaging
                  community events throughout the year.</motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div variants={item} className="absolute bottom-0 left-0 right-0 h-0">
          <img alt="" loading="lazy"
            decoding="async" data-nimg="fill" className="object-cover" style={{
              position: "absolute", height: "100%",
              width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent",
            }}
            src="/assets/images/wave-divider-2.svg" /></motion.div>
      </motion.section>

      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="w-full">
        <motion.div variants={item}
          className="w-full py-8 md:py-10 lg:py-0 lg:h-14.75 flex flex-col gap-5 items-center overflow-hidden px-5 md:px-8 lg:px-0">
          <motion.h2 variants={item} className="font-oswald font-bold text-2xl md:text-3xl lg:text-[45px] leading-tight md:leading-snug lg:leading-14.75 text-black text-center capitalize w-full whitespace-normal lg:whitespace-pre-wrap">LOCATION MAP</motion.h2>
        </motion.div>
      </motion.section>

      <motion.section
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative w-full flex gap-8 md:gap-12 lg:gap-[60px] items-center justify-center overflow-hidden px-5 md:px-12 lg:px-[170px] py-8 md:py-12 lg:py-[60px]">
        <motion.div variants={item} className="flex-1 h-64 md:h-80 lg:h-[300px] flex items-start overflow-hidden px-0 py-1">
          <motion.div variants={item} className="bg-black/5 flex-1 h-full rounded-md relative overflow-hidden transform transition-transform duration-300 hover:scale-102"><a
            href="https://www.google.com/maps/dir//MKJ+Farm,+6844+W+Hughes+Rd,+Deansboro,+NY+13328/@42.9865242,-75.4362035,17z/data=!4m8!4m7!1m0!1m5!1m1!1s0x89d96675a5d329c3:0xaa54a0261dd9b06a!2m2!1d-75.4340148!2d42.9865203"
            target="_blank" rel="noopener noreferrer" className="block w-full h-full cursor-pointer"><iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2948.123456789012!2d-75.4340148!3d42.9865203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d96675a5d329c3%3A0xaa54a0261dd9b06a!2sMKJ+Farm%2C+6844+W+Hughes+Rd%2C+Deansboro%2C+NY+13328!5e0!3m2!1sen!2sus!4v1703123456789!5m2!1sen!2sus"
              width="100%" height="100%" style={{ border: "0" }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="MKJ Farm Location"
              className="rounded-md"></iframe></a></motion.div>
        </motion.div>
        <motion.div variants={item} className="absolute bottom-0 left-0 right-0 h-0">
          <motion.div variants={item} className="absolute inset-x-0 -inset-y-px"><img alt="" loading="lazy"
            decoding="async" data-nimg="fill" className="object-cover" style={{
              position: "absolute",
              height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent"
              ,
            }} src="/assets/images/wave-divider-1.svg" /></motion.div>
        </motion.div>
      </motion.section>

      <motion.section 
       variants={container} 
       initial="hidden" 
       whileInView="show" 
       viewport={{ once: true, amount: 0.2 }}
        className="bg-white w-full flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-10 xl:gap-[60px] items-start overflow-hidden pb-12 md:pb-16 lg:pb-20 xl:pb-25 pt-8 md:pt-10 lg:pt-12.5 px-5 md:px-8 lg:px-16 xl:px-25">
        <motion.div variants={item}
          className="w-full lg:flex-1 flex flex-col items-start justify-center min-h-0 min-w-0 overflow-hidden">
          <motion.div variants={item} className="flex flex-col gap-4 md:gap-5 items-start">
            <motion.h2 variants={item}
              className="font-oswald font-bold text-2xl md:text-3xl lg:text-[45px] leading-tight md:leading-snug lg:leading-14.75 text-[#333] capitalize">
              A Mountain with a Mission.</motion.h2>
            <motion.div variants={item}
              className="font-archivo font-normal text-sm md:text-base lg:text-[17px] leading-relaxed md:leading-6 lg:leading-6.5 text-[#6e6e6e] w-full xl:w-[589px] whitespace-normal xl:whitespace-pre-wrap">
              <motion.p variants={item} className="mb-3">Marshall Mountain Resort is becoming something bold
                a destination where nature, movement, and connection collide.</motion.p>
              <motion.p variants={item} className="font-bold mb-3">A place powered by:</motion.p>
              <motion.p variants={item} className="mb-3">* E-bikes and trail culture</motion.p>
              <motion.p variants={item} className="mb-3">* Big skies and mountain sunsets</motion.p>
              <motion.p variants={item}>* Experiences built for connection</motion.p>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div variants={item}
          className="w-full lg:flex-1 xl:w-[614px] h-64 md:h-96 lg:h-auto lg:self-stretch flex flex-col items-start justify-center">
          <motion.div variants={item} className="flex-1 min-h-0 min-w-0 w-full relative transform transition-transform duration-300 hover:scale-102">
            <motion.div variants={item} className="absolute inset-0 pointer-events-none">
              <div className="absolute bg-[#d9d9d9] inset-0"></div>
              <div className="absolute inset-0 overflow-hidden"><img alt="Mountain mission" loading="lazy"
                decoding="async" data-nimg="fill" className="object-cover" style={{
                  position: "absolute",
                  height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0",
                  color: "transparent",
                }} src="/images/mission.jpg" /></div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.div className="w-full">
        <motion.section variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
          className="bg-white w-full flex flex-col gap-8 md:gap-10 lg:gap-[45px] items-center overflow-hidden pt-0 px-5 md:px-8 lg:pl-25 lg:pr-0">
          <div
            className="bg-white w-full flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-[60px] items-center overflow-hidden pb-8 md:pb-10 lg:pb-12.5 lg:pr-0 pt-8 md:pt-12 lg:pt-25">
            <div className="w-full lg:w-auto flex flex-row items-center lg:self-stretch">
              <div
                className="bg-white w-full lg:w-auto xl:w-[423px] h-full flex flex-col gap-4 md:gap-6 lg:gap-[25px] items-start justify-center overflow-hidden">
                <p
                  className="font-oswald font-semibold text-xs md:text-sm text-[#dadada] uppercase tracking-[0.84px] leading-6 w-full whitespace-normal lg:whitespace-pre-wrap">
                  Testimonials carousel</p>
                <h2
                  className="font-oswald font-bold text-2xl md:text-3xl lg:text-[45px] leading-tight md:leading-snug lg:leading-14.75 text-[#333] capitalize w-full whitespace-normal lg:whitespace-pre-wrap">
                  Guests Love Their Time on the Mountain</h2>
                <p
                  className="flex gap-2.5 items-center text-[#5e8591] leading-6 font-oswald font-semibold text-xs md:text-sm uppercase tracking-[0.84px]">
                  <span>See Guest Reviews</span><img alt="arrow" loading="lazy" width="16" height="16"
                    decoding="async" data-nimg="1" style={{ color: "transparent" }}
                    src="/assets/icons/long-arrow-right.svg" />
                </p>
              </div>
            </div>
            <div className="w-full lg:flex-1 flex flex-col items-start justify-center overflow-hidden pl-0">
              <div className="overflow-hidden w-full">
                <div className="flex gap-4 md:gap-5">
                  <div className="flex-[0_0_auto] min-w-0">
                    <div
                      className="w-[280px] md:w-[320px] lg:w-[363.5px] min-h-[180px] md:h-50 flex flex-col gap-4 md:gap-5 items-start overflow-hidden p-6 md:p-7 lg:p-8.75 bg-[#5e8591]">
                      <p
                        className="font-archivo font-medium italic text-base md:text-lg lg:text-[20px] leading-relaxed md:leading-6 lg:leading-6.5 w-full whitespace-normal lg:whitespace-pre-wrap text-white/75">
                        Best wedding weekend ever</p>
                      <div className="w-full flex gap-4 md:gap-6 lg:gap-[25px] items-center">
                        <div
                          className="w-12 h-12 md:w-16 md:h-16 lg:w-[65px] lg:h-[65px] relative flex-shrink-0">
                          <div className="bg-[#d9d9d9] w-full h-full"></div>
                        </div>
                        <div
                          className="flex-1 flex flex-col gap-1 md:gap-2.5 items-start justify-center whitespace-normal lg:whitespace-pre-wrap">
                          <h3
                            className="font-oswald font-bold text-base md:text-lg lg:text-[20px] leading-tight md:leading-7 lg:leading-[29px] w-full text-white">
                            Mr. John Doe</h3>
                          <p
                            className="font-oswald font-semibold text-xs md:text-sm uppercase tracking-[0.84px] leading-6 w-full text-[#ebebeb]">
                            Clients</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-[0_0_auto] min-w-0">
                    <div
                      className="w-[280px] md:w-[320px] lg:w-[363.5px] min-h-[180px] md:h-50 flex flex-col gap-4 md:gap-5 items-start overflow-hidden p-6 md:p-7 lg:p-8.75 bg-[#f9f9f9]">
                      <p
                        className="font-archivo font-medium italic text-base md:text-lg lg:text-[20px] leading-relaxed md:leading-6 lg:leading-6.5 w-full whitespace-normal lg:whitespace-pre-wrap text-[#6e6e6e]">
                        Our company came back more connected</p>
                      <div className="w-full flex gap-4 md:gap-6 lg:gap-[25px] items-center">
                        <div
                          className="w-12 h-12 md:w-16 md:h-16 lg:w-[65px] lg:h-[65px] relative flex-shrink-0">
                          <div className="bg-[#d9d9d9] w-full h-full"></div>
                        </div>
                        <div
                          className="flex-1 flex flex-col gap-1 md:gap-2.5 items-start justify-center whitespace-normal lg:whitespace-pre-wrap">
                          <h3
                            className="font-oswald font-bold text-base md:text-lg lg:text-[20px] leading-tight md:leading-7 lg:leading-[29px] w-full text-[#868686]">
                            Mr. John Doe</h3>
                          <p
                            className="font-oswald font-semibold text-xs md:text-sm uppercase tracking-[0.84px] leading-6 w-full text-[#bebebe]">
                            Clients</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-[0_0_auto] min-w-0">
                    <div
                      className="w-[280px] md:w-[320px] lg:w-[363.5px] min-h-[180px] md:h-50 flex flex-col gap-4 md:gap-5 items-start overflow-hidden p-6 md:p-7 lg:p-8.75 bg-[#f9f9f9]">
                      <p
                        className="font-archivo font-medium italic text-base md:text-lg lg:text-[20px] leading-relaxed md:leading-6 lg:leading-6.5 w-full whitespace-normal lg:whitespace-pre-wrap text-[#6e6e6e]">
                        The farmhouse was perfect for our friends</p>
                      <div className="w-full flex gap-4 md:gap-6 lg:gap-[25px] items-center">
                        <div
                          className="w-12 h-12 md:w-16 md:h-16 lg:w-[65px] lg:h-[65px] relative flex-shrink-0">
                          <img alt="Mr. John Doe" loading="lazy" decoding="async" data-nimg="fill"
                            className="object-cover" style={{
                              position: "absolute", height: "100%",
                              width: "100%", left: "0", top: "0", right: "0", bottom: "0",
                              color: "transparent",
                            }} src="/assets/images/testimonial.jpg" />
                        </div>
                        <div
                          className="flex-1 flex flex-col gap-1 md:gap-2.5 items-start justify-center whitespace-normal lg:whitespace-pre-wrap">
                          <h3
                            className="font-oswald font-bold text-base md:text-lg lg:text-[20px] leading-tight md:leading-7 lg:leading-[29px] w-full text-[#868686]">
                            Mr. John Doe</h3>
                          <p
                            className="font-oswald font-semibold text-xs md:text-sm uppercase tracking-[0.84px] leading-6 w-full text-[#bebebe]">
                            Clients</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
        <div className="mb-12 md:mb-16 lg:mb-25">
          <div className="w-full flex gap-3 h-[22px] items-end justify-center"><button
            className="transition-all cursor-pointer bg-[#bebebe] h-3 w-12.5"
            aria-label="Go to slide 1"></button><button
              className="transition-all cursor-pointer bg-[#dadada] w-3 h-3 hover:bg-[#bebebe]"
              aria-label="Go to slide 2"></button><button
                className="transition-all cursor-pointer bg-[#dadada] w-3 h-3 hover:bg-[#bebebe]"
                aria-label="Go to slide 3"></button></div>
        </div>
      </motion.div>

      <motion.section 
        variants={container} 
        initial="hidden" 
        whileInView="show" 
        viewport={{ once: true, amount: 0.2 }}
        className="relative min-h-[300px] md:min-h-[250px] lg:h-[223px] w-full py-8 md:py-12 lg:py-0 px-5 md:px-8 lg:px-0">
        <motion.div variants={item} className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#434343] inset-0"></div>
          <div className="absolute inset-0 opacity-20 overflow-hidden"><img alt="Schedule a tour" loading="lazy"
            decoding="async" data-nimg="fill" className="object-cover" style={{
              position: "absolute",
              height: "100%", width: "100%", left: "0", top: "0", right: "0", bottom: "0", color: "transparent"
              ,
            }} src="/images/tour.jpg" /></div>
        </motion.div>
        <motion.div variants={item}
          className="relative h-full flex flex-col items-center justify-center gap-6 md:gap-8 lg:gap-0">
          <motion.h2 variants={item}
            className="font-oswald font-bold text-2xl md:text-3xl lg:text-[45px] leading-tight md:leading-snug lg:leading-14.75 text-white text-center capitalize lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-11">
            Schedule a Tour</motion.h2>
          <motion.div variants={item}
            className="flex flex-col md:flex-row gap-4 md:gap-6 lg:gap-8 w-full max-w-md md:max-w-none lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-[123px] lg:w-auto">
            <motion.div variants={item} tabIndex={0}><a
              className="transition-colors inline-flex items-center justify-center bg-[#5e8591] px-3 font-oswald font-semibold text-sm text-white uppercase tracking-[0.84px] leading-6 hover:bg-[#4a6970] bg-[#ebebeb] px-6 md:px-8 lg:px-[38px] py-3 md:py-4 lg:py-[15px] !text-[#a4a4a4] font-oswald font-semibold text-xs md:text-sm uppercase tracking-[0.84px] leading-6 w-full md:w-auto"
              href="/contact">Plan a Wedding or Event</a></motion.div>
            <motion.div variants={item} tabIndex={0}><a
              className="transition-colors inline-flex items-center justify-center bg-[#5e8591] px-3 font-oswald font-semibold text-sm text-white uppercase tracking-[0.84px] leading-6 hover:bg-[#4a6970] w-full md:w-auto px-6 md:px-8 py-3 md:py-4 lg:py-[15px]"
              href="/contact">Book Lodging</a></motion.div>
          </motion.div>
        </motion.div>
      </motion.section>

      <motion.section 
       variants={container} 
       initial="hidden" 
       whileInView="show" 
       viewport={{
       once: true, amount: 0.2
      }}
        className="w-full relative py-20 bg-linear-to-br from-gray-50 via-white to-gray-100 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/images/pattern.png')] opacity-5 bg-repeat bg-center"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div variants={item} className="flex justify-center lg:justify-start order-2 lg:order-1">
              <div className="relative group cursor-pointer"><img
                alt="Stephanie - Event Sales &amp; Experience Manager at Marshall Mountain Resort"
                loading="lazy" width="450" height="550" decoding="async" data-nimg="1"
                className="rounded-2xl shadow-2xl object-cover border-4 border-white transition-transform duration-300 group-hover:scale-105"
                style={{ color: "transparent" }} src="/images/steve.jpg" />
                <div
                  className="absolute -bottom-4 -right-4 w-full h-full bg-linear-to-br from-blue-500/20 to-green-500/20 rounded-2xl -z-10">
                </div>
              </div>
            </motion.div>
            <motion.div variants={item} className="text-center lg:text-left order-1 lg:order-2">
              <motion.h2 variants={item} className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8 font-oswald">
                Meet Stephanie</motion.h2>
              <motion.p variants={item} className="text-lg text-gray-700 mb-6 leading-relaxed font-archivo">
                Stephanie is the Event Sales &amp; Experience Manager at Marshall Mountain Resort, with over a
                decade of experience in weddings, private events, and high-end hospitality. She is known for
                crafting elevated, seamless celebrations that feel both intentional and effortless, whether an
                intimate single-day gathering or a fully immersive destination wedding weekend.</motion.p>
              <motion.p variants={item} className="text-lg text-gray-700 mb-10 leading-relaxed font-archivo">From
                initial vision through on-site execution, Stephanie
                oversees every detail with precision, discretion, and care. Her calm, experience-driven approach
                ensures a smooth flow for guests and a refined, stress-free experience for couples and clients
                allowing them to remain fully present in a celebration that is thoughtfully curated and unmistakably
                their own.</motion.p>
              <motion.div variants={item}
                className="bg-white/80 backdrop-blur-sm rounded-xl lg:p-8 p-6 shadow-lg border border-gray-200">
                <motion.h3 variants={item} className="text-xl font-semibold text-gray-900 mb-4 font-oswald">Contact
                  Stephanie</motion.h3>
                <motion.div variants={item} className="space-y-3 text-gray-700 font-archivo">
                  <motion.p variants={item} className="text-base">6844 W Hughes Rd,</motion.p>
                  <motion.p variants={item} className="text-base">Deansboro, NY 13328</motion.p>
                  <motion.p variants={item} className="text-base font-medium">(315) 841-3095</motion.p>
                  <motion.p variants={item}
                    className="text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors">
                    Stephanie@marshallmountainresort.com</motion.p>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}