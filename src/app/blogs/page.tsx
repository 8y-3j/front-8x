import React from "react";
import moment from "moment";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import HomeMedia from "@/assets/svg/home-media.svg";
import { Metadata } from "next";
import { metadata as defaultMetadata } from "@/app/layout";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Blogs",
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Blogs",
  },
};

const Blogs = () => {
  const blogs = [
    {
      title: "sed do eiusmod tempor incididunt ut labore et dolore apasand",
      image:
        "https://s3-alpha-sig.figma.com/img/bc69/8518/bf9e8955dd0abc2dd0ce45ae33f8c237?Expires=1739750400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=X1oRSatXmwzDyy286C6mJ0L6uytoKnAt96NOj0eOnMlisVfeTjPdpazeogKbmDPiCL5Sti9FhsESYNnf7Vb5w6uRr4l~7WBijJX~SAj90JTyUqQ83MFRV1iE5yznzsUV2NoCRkvr1kXvbOuo1pKN47d56C10XaW5pubYTyxDUsU4MhKOr-LJt-Uo9tR23y4G1jMqgIVadpqPFkT1SK8C5~64a93WFap2STYchQXaZdVBKwXTnwdV0ZzeDfBKmG1Ip55bcZVjRQOmSWBigIAlLy-epCyMuYa8a0ZHuILLVXh9pT73O7nmhwdmUvKgS556mGhlhkaTlPcjixY5A~S7pg__",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      date: new Date("Jan 27, 2025"),
    },
    {
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
      image:
        "https://s3-alpha-sig.figma.com/img/da85/50b2/2fcd6697315c54a42fc622e80aecec99?Expires=1739750400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=DfUut7FJMypyRqiyNyVS7-wfhwSIYWirQ1VrXE17MnGVfkzIr3UQ0eL~WWjtmmkcgDykZd0-gT-C5nunW5aeMbB5ha408ZrQn0Yuc0Tumz7IeBZ1xFFAsSe1R8iBiJpOuqxqL8rUiCzJsnkOfS3G-R35qiaVzvQIs2FK4TDbqyboUhbeRV~O0DU6sHbYAek2s0PijwsgSetEckoaPW1IAtcAO~SiaVTt1Tjcwv-w2DitecThDPXiarzvK6eSFOVJSXRBwf6CciS-U0w4I5x-J85GWZV-Rh1fjbTgmi~NPZV~6hMuGpM9hK-~E4rRV3~TqENsic3bi2UnjSkgrtDkcQ__",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      date: new Date("Jan 25, 2025"),
    },
    {
      title: "Exercitation ullamco laboris nisi ut aliquip ex ea commodo",
      image:
        "https://s3-alpha-sig.figma.com/img/02cf/3225/25ff23be9ce4bd7be5c1f55df0ccad46?Expires=1739750400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ViIr0FjY8qkAY4auUFH1YHsGoDWuf3ERZgRVMj1maY8BHLaCSw4RzD1z7SUyUc1bKXCPDcaCDXBmaYqPUBso4hsRb-MkAgxd9AjnOXy~Htuckc1psmC6o~RERt3x4UwOL00asLbAaVCIUTSJm6zSG-F-xdG5XWHz1DqtwQhnRdvwt6taBliozczQXdt4fSi4Suv4OJ1RwlXKlpogYFLJ9SCpV6QHu1u8pVQxNwc09lCt~3FkN08IajGbv0Q5FUgqO02lkKJ6ERGTaKfmYAVQSD~BuZx8saq8a4Q2PcKfy2S8FKkUAPx-KlDrHxZvLl~58Ld223m86QOw5rc3VoLg5A__",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      date: new Date("Jan 21, 2025"),
    },
    {
      image:
        "https://s3-alpha-sig.figma.com/img/5968/64c3/a33ccb76c228cb5e6ccbdc0f260f60f4?Expires=1739750400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=mPMT-vLxDqN105YH-2jfIF6U8uHLSmy~MIorot4G2O2zlvwwG7P20MD-gGwmar1BwxK3~IJ3J266GAq~6GTC5DazTWk~zbJ7KzgfpMoL~B9~UTIFLRYFR~9HP3wlOnz4CPArGIE3sjDpmIaMNw4crUEH4U7GUxfH0LxhH~C7-SgTbCrCd~qerqPN29QukPLZ-bzXwHsUzZ776nnr5ZSNtW-6~k~pp2XE9R47sRvW8w~GgNvN~GVkkaM4KzMiN4gKcdxURnZ9ks0Sw4ZzyY6iXqE-Z4nb2GmFNcxp3rkFLH2xhK8G6OmuK4eKetOw1xmrWX6IVSw2vqqMnwE6cQs7nQ__",
      title: "Duis aute irure dolor in reprehenderit in voluptate velit esse",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      date: new Date("Jan 16, 2025"),
    },
    {
      image:
        "https://s3-alpha-sig.figma.com/img/a45c/33aa/4476506eba35ae3a06bb66a4eec5c1c0?Expires=1739750400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=nXH9ftPnJijHLtWrzxG520KfabZmf4FLbzDcPSfav-F5r5lC-x28McO9-TOxk5RkVFZMvg9~-1Xr~TbbVBSAC41hSgYYVv76Es2Up0BWZlvvm6C0JVsW9VqKKgoiALmMEqMqfxxcDMqGw08Y1dTBDp4afFyqIM1~Xy-x~8Rok5zUJ9sTuvYvHsbBU7gLGKGOJ58AiXN~seQt6zmhFWtUPSBv4GkfAzW~amWBFlHX19nDG1BkElGNnPYTjc1KpQnKXT5wsOCJUHBRnVofablBzQZjmihRw4CpSZoCitOYKGwf28r58qdJOuZwU6WCWgnosGK1DZw~WeJUvBsIpLCAog__",
      title: "Excepteur sint occaecat cupidatat non proident, sunt in",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      date: new Date("Jan 12, 2025"),
    },
    {
      image:
        "http://s3-alpha-sig.figma.com/img/d779/1ee6/f9ad0030ebb69ffb39f1628fc06de1de?Expires=1739750400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=T4AX4ngsOPwr574nnIOpYYAQuFw0mN4lsUUuDTy0lloHrWNjy1xeXgE7oW5s9goonIMhHIKMxG2XMdXpdlzlb8OVdsSt3PCFa17Nx-2xXsWeaONKvwy3GTTGEQxMvy~rzPIUFX-KQ779XQ4feZjfHuidEVknscc8L3zDJGR40qZ34PPEhtA5CJB~gc1xEnDfHfYee-NhqpfPAxN1RmC1-zkNAiU5G5k7BRCCA-BIqQ~4tO6or9BG-I4dD402cTI4O9g17Pbq-pv67GthrHMwDP2LlK4805zFAsh2mY42Z8sDrgvagqzfBRxFulgjLIZ4~gCthMS2YGG8brwe0yHSlQ__",
      title: "culpa qui officia deserunt mollit anim id est laborum apasand",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      date: new Date("Jan 08, 2025"),
    },
  ];
  return (
    <main className="grid sm:grid-cols-2 grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 py-10 px-6 md:p-20 relative">
      <HomeMedia className="absolute lg:block hidden top-1/2 -z-10 rotate-[-7.15deg] opacity-30" />
      {blogs.map((blog, index) => (
        <div
          key={index}
          className={cn("flex flex-col gap-2", {
            "lg:mt-10": index > 2,
          })}
        >
          <img
            src={blog.image}
            alt={blog.title}
            className="h-[180px] w-full rounded-[20px] object-cover"
          />
          <div className="text-primary-foreground text-[12.5px] md:text-[14px] font-medium">
            {moment(blog.date).format("MMM DD, YYYY")}
          </div>
          <div className="font-semibold line-clamp-2 text-[14px] md:text-[18px] leading-[20px] md:leading-[26px]">
            {blog.title}
          </div>
          <div className="text-primary-foreground font-medium text-[13px] leading-5">
            {blog.content}
          </div>
          <Button className="text-destructive border-ring button-read-more w-full font-semibold text-[11px] md:text-[13px] leading-4 border py-2 md:py-3.5 h-auto rounded-[10px]">
            Read More
          </Button>
        </div>
      ))}
    </main>
  );
};

export default Blogs;
