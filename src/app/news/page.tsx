"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import ReactPaginate from "react-paginate";
import { appConfig as config } from "@/lib/utils";
import HomeMedia from "@/assets/svg/home-media.svg";
import Media from "@/components/common/Media";
import Toast from "@/components/ui/toast";
import Tag from "@/components/ui/tag";
import { IToastContent, ToastType } from "@/lib/types";
import { apiService } from "@/services/api.service";
import { INews } from "@/types";
import { cn, reservedTags } from "@/lib/utils";
import NewsItem from "./NewsItem";
import { amiko } from "../fonts";
import DownloadExtra from "@/components/common/DownloadExtra";

const defaultToastContent: IToastContent = {
  title: "",
  message: "",
  type: ToastType.success,
};

const limit = 10;

const sleep = (ms: number) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, ms);
  });
};

const News = () => {
  const [news, setNews] = useState<INews[]>([]);
  const [loading, setLoading] = useState(true);
  // toast
  const [showToast, setShowToast] = React.useState(false);
  const [toastContent, setToastContent] =
    useState<IToastContent>(defaultToastContent);
  const notification = {
    success: (title: string, message: string) => {
      setToastContent({ title, message, type: ToastType.success });
      setShowToast(true);
    },
    error: (title: string, message: string) => {
      setToastContent({ title, message, type: ToastType.error });
      setShowToast(true);
    },
  };
  // pagination
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const pageCount = useMemo(() => Math.ceil(total / limit), [total]);
  const handlePageClick = useCallback(
    (event: any) => {
      console.log("page click", event.selected);
      setPage(event.selected);
    },
    [page]
  );
  // tag click
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const handleClickTag = useCallback(
    (tag: string) => {
      const newTags = selectedTags.includes(tag)
        ? selectedTags.filter((it) => it !== tag)
        : [...selectedTags, tag];
      setSelectedTags(newTags);
      setPage(0);
    },
    [selectedTags]
  );
  useEffect(() => {
    setLoading(true);
    apiService
      .getNews({ limit, page, tags: selectedTags })
      .then((res) => {
        setNews(res.data);
        setTotal(res.pager.total);
      })
      .catch((err) => notification.error("Loading news", err.message))
      .finally(() => setLoading(false));
  }, [page, selectedTags]);

  // update page title
  useEffect(() => {
    document.title = `News - ${config.appName}`;
  }, []);

  return (
    <>
      <main>
        <div className="relative">
          {/* <HomeMedia className="absolute lg:block hidden rotate-[-7.15deg] opacity-30" /> */}
        </div>
        <div className="z-20 max-w-[60rem] mx-auto w-full py-5 opacity-100">
          <h4>Filter news by tags below:</h4>
          <ul className="mt-2 flex flex-wrap gap-1">
            {reservedTags.map((tag) => (
              <li key={tag} className="">
                <Tag
                  label={tag}
                  active={selectedTags.includes(tag)}
                  onClick={() => handleClickTag(tag)}
                />
              </li>
            ))}
          </ul>
          <ul className="lg:mb-10 lg:mt-5 mb-5 mt-3 flex flex-col gap-4 md:gap-6">
            {loading && <p className="text-center">Loading...</p>}
            {!loading && news.length === 0 && (
              <p className="text-center">Sorry, no news found!</p>
            )}
            {!loading &&
              news.length > 0 &&
              news.map((it) => (
                <li key={it.id}>
                  <NewsItem news={it} />
                </li>
              ))}
          </ul>
          <div className="flex justify-center">
            <ReactPaginate
              className="flex"
              breakClassName="px-1"
              breakLinkClassName="px-2"
              pageClassName="px-3 py-1 border border-ring"
              pageLinkClassName=""
              previousClassName="px-1 py-1 border border-ring"
              nextClassName="px-1 py-1 border border-ring"
              activeLinkClassName="font-bold text-destructive"
              disabledClassName="opacity-30"
              breakLabel="..."
              nextLabel="Next >"
              onPageChange={handlePageClick}
              pageRangeDisplayed={5}
              forcePage={page}
              pageCount={pageCount}
              previousLabel="< Prev"
              renderOnZeroPageCount={null}
            />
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
        <Toast
          open={showToast}
          title={toastContent.title}
          message={toastContent.message}
          type={toastContent.type}
          onClose={() => setShowToast(false)}
        />
      </main>
    </>
  );
};

export default News;
