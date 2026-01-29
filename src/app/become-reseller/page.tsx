import { cn, appConfig as config } from "@/lib/utils";
import React from "react";
import HomeMedia from "@/assets/svg/home-media.svg";
import Media from "@/components/common/Media";
import DownloadExtra from "@/components/common/DownloadExtra";
import ContactList from "@/components/common/ContactList";
import { Metadata } from "next";
import { metadata as defaultMetadata } from "@/app/layout";
import { amiko } from "../fonts";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Become Reseller",
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Become Reseller",
  },
};

const BecomePage = () => {
  return (
    <main>
      <div className="flex flex-col items-center mt-16 lg:mt-32">
        <div
          className={cn(
            "font-bold text-[25px] md:text-[50px] text-center lg:leading-[50px]",
            amiko.className
          )}
        >
          Do You Want To{" "}
          <span className="text-destructive">Become Reseller</span>?
        </div>
        <div className="text-center mx-auto mt-2 px-5 max-w-3xl font-medium text-[15px] sm:text-[18px] leading-[26px] text-primary-foreground">
          This page is dedicated for resellers. For troubleshooting or any issue
          plese contact us.
        </div>
        <div className="flex flex-wrap md:gap-5 mt-5 md:mt-10 justify-center gap-3">
          <ContactList />
        </div>
      </div>
      <div className="relative pt-10 md:pt-24 flex items-center w-full flex-col">
        <div
          className={cn(
            "font-bold text-[25px] md:text-[50px] lg:leading-[50px]",
            amiko.className
          )}
        >
          Download <span className="text-destructive">{config.appName}</span>
        </div>
        <HomeMedia className="w-full mt-10 lg:block hidden" />
        <Media />
      </div>
      <DownloadExtra />
    </main>
  );
};

export default BecomePage;
