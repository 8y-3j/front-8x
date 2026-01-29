import React from "react";
import HomeMedia from "@/assets/svg/home-media.svg";
import Faq from "@/components/common/Faq";
import QuesitonForm from "@/components/forms/QuesitonForm";
import { metadata as defaultMetadata } from "@/app/layout";
import { Metadata } from "next";
import { faqs } from "@/lib/utils";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Faqs",
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Faqs",
  },
};

const Faqs = () => {
  return (
    <main>
      <div className="relative">
        <HomeMedia className="absolute lg:block hidden rotate-[-7.15deg] z-10 opacity-30" />
        <Faq faqs={faqs} />
      </div>
      <QuesitonForm />
    </main>
  );
};

export default Faqs;
