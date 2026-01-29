import React, { useState } from "react";
import { INews } from "@/types";
import { cn } from "@/lib/utils";

type IProps = {
  news: INews;
} & React.HTMLAttributes<HTMLDivElement>;

const NewsItem: React.FC<IProps> = ({ news }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <article
      className={cn(
        "relative faq border border-ring px-4 pt-2 pb-[40px] bg-[#313131]",
        {
          "max-h-[150px] overflow-y-hidden": !expanded,
          "max-h-fit": expanded,
        }
      )}
    >
      <h3 className="font-medium md:text-[18px] text-[24px]">{news.title}</h3>
      <div className="flex items-center gap-1 mt-1">
        <div className="flex items-center gap-1">
          <img
            src="/logo.png"
            className="w-[24px] h-[24px] rounded-full border border-ring"
            alt="Administrator"
          />
          <p className="text-sm text-secondary">Adminitator</p>
        </div>
        <span>-</span>
        <p className="text-sm text-info">
          {new Date(news.updated_at).toLocaleDateString()}
        </p>
      </div>
      <div className="mt-2 w-full h-[1px] bg-secondary opacity-20"></div>
      <div
        className="mt-4"
        dangerouslySetInnerHTML={{ __html: news.content }}
      ></div>
      <div
        className="absolute z-21 bottom-0 left-0 w-full h-[30px]
        flex justify-end px-4 pt-1"
        style={{
          background:
            "linear-gradient(98.9deg, rgb(30 30 30 / 90%) -3.94%, rgb(30 30 30) 119.46%)",
        }}
      >
        <a
          className="cursor-pointer text-sm text-card-foreground"
          onClick={() => setExpanded(!expanded)}
        >
          {!expanded ? "Show more..." : "Show less..."}
        </a>
      </div>
    </article>
  );
};

export default NewsItem;
