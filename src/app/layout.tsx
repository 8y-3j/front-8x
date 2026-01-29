import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/common/navbar";
import { montserrat } from "./fonts";
import Footer from "@/components/common/footer";
import Container from "@/components/common/container";
import { DeviceInfoProvider } from "@/contexts/DeviceInfoContext";
import { PaySettingProvider } from "@/contexts/PaySettingContext";
import { PlaylistsProvider } from "@/contexts/PlaylistsContext";
import { Toaster } from "react-hot-toast";
import { appConfig, appConfig as config, domain } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    default: `Manage Your Playlists - ${config.appName}`,
    template: `%s - ${config.appName}`,
  },
  description: `${config.appName} ULTRA HD streaming your favorite shows.`,
  metadataBase: new URL(process.env.SITE_URL || `https://${domain}`),
  openGraph: {
    title: {
      default: `${config.appName} ULTRA HD`,
      template: `%s - ${config.appName}`,
    },
    description: `${config.appName} ULTRA HD streaming your favorite shows.`,
    siteName: appConfig.appName,
    images: appConfig.seoImage,
  },
  applicationName: config.appName,
  keywords: [
    config.appName,
    "General Player",
    "M3U Player",
    "General IPTV Player",
    "IPTV Player",
    "9Xtream",
    "9Xtream 4K",
    "Live",
    "VOD",
    "Series",
    "ULTRA HD",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} antialiased`}>
        <Container>
          <Navbar />
          <DeviceInfoProvider>
            <PlaylistsProvider>
              <PaySettingProvider>{children}</PaySettingProvider>
            </PlaylistsProvider>
          </DeviceInfoProvider>
        </Container>
        <Toaster />
        <Footer />
      </body>
    </html>
  );
}
