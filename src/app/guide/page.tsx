"use client";
import React, { useEffect } from "react";
import { appConfig as config } from "@/lib/utils";

const guides = [
  {
    title: `How to Install ${config.appName} on Your Roku TV?`,
    link: "/guide/install-roku",
  },
];

export default function GuideLayout() {
  // update page title
  useEffect(() => {
    document.title = `Guides - ${config.appName}`;
  }, []);

  return (
    <>
      <main>
        <div className="pt-16 pb-8 mt-1">
          <ul>
            {guides.map((guide) => (
              <li className="underline" key={guide.link}>
                <a href={guide.link}>{guide.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
