import { cn, homepageFaqs, appConfig as config } from "@/lib/utils";
import { amiko } from "./fonts";
import HomeMedia from "@/assets/svg/home-media.svg";
import { Button } from "@/components/ui/button";
import Ellipsis from "@/assets/svg/ellipsis.svg";
import Carousel from "@/components/ui/carousel";
import Check from "@/assets/svg/check.svg";
import Mac from "@/assets/images/mac.png";
import Website from "@/assets/images/website.png";
import SplashImage from "@/assets/images/splash.jpg";
import Faq from "@/components/common/Faq";
import { Metadata } from "next";
import { metadata as defaultMetadata } from "./layout";
import Media from "@/components/common/Media";
import DownloadExtra from "@/components/common/DownloadExtra";
import VideoTutorials from "@/components/common/VideoTutorials";
import { youtubeVideos } from "@/lib/utils";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: `Home - ${config.appName}`,
  openGraph: {
    ...defaultMetadata.openGraph,
    title: `Home - ${config.appName}`,
  },
};

const showYoutubeVideos = true;

export default function Home() {
  const steps = [
    {
      title: "Download For Free",
      body: `With just a few clicks, you can download our application from application stores. Take advantage of a free trial and explore the vast material library before subscribing.`,
    },
    {
      title: "Add Your Playlist",
      body: "Explore our suggested collections in action, drama, sports, and other categories, or import your own playlists.",
    },
  ];

  const prices = [
    {
      title: "1 Year",
      per: "month",
      price: "$7.99",
      uget: [
        "Free Updates",
        "27X7 Supports",
        "Lorem ipsum dolor sit",
        "consectetur adipiscing elit",
        "sed do eiusmod",
      ],
    },
    {
      title: "2 Years",
      price: "14.99",
      per: "2 Year",
      uget: [
        "Free Updates",
        "27X7 Supports",
        "Lorem ipsum dolor sit",
        "consectetur adipiscing elit",
        "sed do eiusmod",
      ],
    },
    {
      title: "3 Years",
      price: "$19.99",
      per: "3 Year",
      uget: [
        "Free Updates",
        "27X7 Supports",
        "Lorem ipsum dolor sit",
        "consectetur adipiscing elit",
        "sed do eiusmod",
      ],
    },
  ];

  const screenshots = [
    { image: Website },
    { image: SplashImage },
    { image: Mac },
  ];

  return (
    <>
      <div className="overflow-x-hidden relative pt-10 lg:pt-24">
        <div className="flex lg:flex-row flex-col lg:justify-between items-center lg:px-20">
          <div
            className={cn(
              "font-bold lg:max-w-[28rem] text-[25px] md:text-[50px] lg:leading-[50px]",
              amiko.className
            )}
          >
            Stream Your <span className="text-destructive">Favourite</span>{" "}
            Shows
          </div>
          <div className="text-primary-foreground lg:mt-0 font-medium text-[16px] md:text-[27px] leading-[38px] lg:max-w-[28rem]">
            Simply you just need to{" "}
            <span className="text-destructive-foreground">Install</span> it on
            your Smart TV
          </div>
        </div>
        <HomeMedia className="w-full mt-14 lg:block hidden" />
        <Media />
      </div>
      <DownloadExtra />
      {showYoutubeVideos && <VideoTutorials data={youtubeVideos} />}

      <div className="lg:pt-26">
        <div
          className={cn(
            "font-bold text-[25px] -mb-24 lg:-mb-10 md:text-[50px] leading-[77.37px] text-center",
            amiko.className
          )}
        >
          How <span className="text-destructive">{config.appName}</span> Works
        </div>
        <Carousel slides={steps} />
      </div>
      {false && (
        <div className="flex flex-col mt-3 smd:mt-14 lg:mt-26 items-center relative">
          <div
            className={cn(
              "font-bold text-[25px] md:text-[50px] leading-[35px] md:leading-[65px] text-center",
              amiko.className
            )}
          >
            Discover Product With
            <br />
            Best <span className="text-destructive">Pricing</span>
          </div>
          <div className="text-center mx-auto mt-2 px-5 max-w-3xl font-medium text-[15px] sm:text-[18px] leading-[26px] text-primary-foreground">
            You can select from a variety of customizable subscription plans. We
            have a strategy for you, regardless of whether you watch sometimes
            or binge-watch:
          </div>
          <div className="flex gap-4 lg:gap-8 mt-5 lg:mt-10 sm:flex-row flex-col">
            {prices.map((price) => (
              <div
                key={price.title}
                className={cn(
                  "pricing lg:py-10 w-full py-5 px-6 gap-4 lg:px-14 rounded-[32px] flex flex-col lg:gap-10",
                  {
                    "border-t border-destructive": price.per === "2 Year",
                  }
                )}
              >
                <div className="flex flex-col lg:gap-8">
                  <div className="flex flex-col gap-4 lg:gap-6">
                    <div
                      className={cn(
                        "bg-foreground/[0.12] rounded-full w-fit p-2 border-2 border-foreground/[0.16]",
                        { "bg-destructive": price.per === "2 Year" }
                      )}
                    >
                      <Ellipsis />
                    </div>
                    <div className="font-medium text-[16px] lg:text-[25px] leading-7">
                      {price.title}
                    </div>
                  </div>
                  <div className="flex items-end">
                    <div className="font-medium text-[25px] lg:text-[42px] leading-[56px]">
                      {price.price}
                    </div>
                    <div className="text-foreground/80 text-[10px] lg:text-[14px] leading-[24px]">
                      / per month
                    </div>
                  </div>
                </div>
                <Button className="py-3 px-3.5 rounded-xl">Get Started</Button>
                <div className="border-t-4 border-foreground/[0.16]"></div>
                <div className="flex flex-col gap-3 lg:gap-4">
                  <div className="font-medium text-[12px] lg:text-[15px] leading-[24px]">
                    What you will get
                  </div>
                  {price.uget?.map((uget) => (
                    <div
                      key={uget}
                      className="text-foreground/80 text-[12px] lg:text-base items-center flex gap-2"
                    >
                      <Check />
                      <span>{uget}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="lg:px-[10rem] px-4 smd:flex-row flex-col bg-background flex gap-4 md:pt-24">
        <div
          className={cn(
            "md:text-[50px] text-[25px] leading-[35px] md:leading-[65px] md:mx-0 mx-auto text-center md:text-left font-bold z-20 pt-10 md:pt-20 bg-background/95",
            amiko.className
          )}
        >
          <span className="text-destructive">App</span>
          <br />
          Screenshot
        </div>
        <Carousel slides={screenshots} />
      </div>
      <div className="flex flex-col mt-5 lg:-mt-[8rem] items-center max-w-[60rem] mx-auto">
        <div
          className={cn(
            "text-[25px] md:text-[50px] font-bold md:leading-[60px]",
            amiko.className
          )}
        >
          Questions & <span className="text-destructive">Answers</span>
        </div>
        <div className="text-center mx-auto mt-2 px-5 max-w-3xl font-medium text-[15px] sm:text-[18px] leading-[26px] text-primary-foreground">
          Check out what {config.appName} is all about! Our clean design makes
          for easy and enjoyable navigation. In 4K Ultra HD, search, browse, and
          stream smoothly.
        </div>
        <Faq faqs={homepageFaqs} />
      </div>
    </>
  );
}
