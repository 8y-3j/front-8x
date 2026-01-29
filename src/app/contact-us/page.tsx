import React from "react";
import HomeMedia from "@/assets/svg/home-media.svg";
import { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";
import ContactList from "@/components/common/ContactList";

export const metadata: Metadata = {
  title: "Contact Us",
  openGraph: {
    title: "Contact Us",
  },
};

const ContactPage = async () => {
  return (
    <main className="relative px-4">
      <HomeMedia className="absolute rotate-[-7.15deg] lg:block hidden bottom-1/2 -z-10 opacity-30" />
      <ContactForm />
      <div className="flex flex-wrap md:gap-5 mt-5 md:mt-10 justify-center gap-3">
        <ContactList />
      </div>
    </main>
  );
};

export default ContactPage;
