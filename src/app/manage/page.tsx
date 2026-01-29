"use client";
import React, { useEffect } from "react";
import { redirect } from "next/navigation";
import { manageTabs } from "@/lib/utils";
import { tokenService } from "@/services/token.service";

// export const metadata: Metadata = {
//   ...defaultMetadata,
//   title: "Manage Playlists",
//   openGraph: {
//     ...defaultMetadata.openGraph,
//     title: "Manage Playlists",
//   },
// };

const Manage = () => {
  useEffect(() => {
    const token = tokenService.get();
    if (!token) {
      // redirect to login
      console.log("[manage] Will show login");
      redirect(`/manage/${manageTabs.login}`);
    } else {
      // redirect to /manage/tab
      console.log("[manage] will go to manage content");
      redirect(`/manage/${manageTabs.playlists}`);
    }
  }, []);

  return (
    <main>
      <div className="pt-16 pb-8">
        <div className="flex items-center justify-center mb-4">
          <img className="w-[120px]" src="/assets/loader.gif" />
        </div>
        <p className="text-center text-lg">Checking authentication...</p>
      </div>
    </main>
  );
};

export default Manage;
