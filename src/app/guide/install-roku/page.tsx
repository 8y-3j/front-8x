"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { appConfig as config } from "@/lib/utils";
import InstallRokuFromPackage from "./InstallPackage";
import InstallRokuFromStore from "./InstallStore";

const InstallRokuGuide = () => {
  // update page title
  useEffect(() => {
    document.title = `How to Install Roku Channel - ${config.appName}`;
  }, []);

  return (
    <main>
      <div className="pt-16 pb-8 mt-[100px]">
        <h1 className="text-center text-3xl font-medium">
          How to Install {config.appName} on Your Roku TV?
        </h1>
      </div>
      <div className="pt-4 max-w-[60rem] m-auto leading-8 text-accent-foreground">
        <ol className="text-white underline">
          <li>
            <a href="#store">1. Install from the Roku channel store</a>
          </li>
          <li>
            <a href="#sideloading">2. Sideload using Roku package file</a>
          </li>
        </ol>
        <article className="pt-[50px]">
          <Link className="cursor-pointer" href="#store">
            <h2 className="text-white text-2xl" id="store">
              Install from the Roku Channel Store
            </h2>
          </Link>
          <InstallRokuFromStore className="mt-2" />
        </article>
        <article className="pt-[50px]">
          <h2 className="text-white text-2xl" id="sideloading">
            Sideload using Roku package file
          </h2>
          <InstallRokuFromPackage className="mt-2" />
        </article>
      </div>
    </main>
  );
};

export default InstallRokuGuide;
