"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  redirect,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { Button, ButtonProps } from "@/components/ui/button";
import HomeMedia from "@/assets/svg/home-media.svg";
import Logout from "@/assets/svg/logout.svg";
import LoginForm from "@/components/forms/LoginForm";
import { useDeviceInfo } from "@/contexts/DeviceInfoContext";
import { usePaySetting } from "@/contexts/PaySettingContext";
import { usePlaylists } from "@/contexts/PlaylistsContext";
import { cn } from "@/lib/utils";
import { Activate, DeviceInfo, PlaylistTable } from "./_components";
import { manageTabs } from "@/lib/utils";
import { apiService } from "@/services/api.service";
import { tokenService } from "@/services/token.service";
import Toast from "@/components/ui/toast";
import { IToastContent, ToastType } from "@/lib/types";
import AlertDialog from "@/components/ui/alert-dialog";

// export const metadata: Metadata = {
//   ...defaultMetadata,
//   title: "Manage Playlists",
//   openGraph: {
//     ...defaultMetadata.openGraph,
//     title: "Manage Playlists",
//   },
// };

const defaultToastContent: IToastContent = {
  title: "",
  message: "",
  type: ToastType.success,
};

type ManagePageProps = {
  params: { tab: string };
};

const Manage = ({ params }: ManagePageProps) => {
  const { deviceInfo, setDeviceInfo, initDeviceInfo } = useDeviceInfo();
  const { setPlaylists, initPlaylists } = usePlaylists();
  const { setPaySetting } = usePaySetting();
  const router = useRouter();
  const sp = useSearchParams();
  const spResult = sp.get("r");
  const spMessage = sp.get("m");
  const pathname = usePathname();
  const tab = params.tab;
  const isPlaylisting = useMemo(() => tab === manageTabs.playlists, [tab]);
  const isActivating = useMemo(() => tab === manageTabs.activate, [tab]);
  const isLogging = useMemo(() => tab === manageTabs.login, [tab]);
  const isManaging = useMemo(
    () => isPlaylisting || isActivating,
    [isPlaylisting, isActivating]
  );
  const [showToast, setShowToast] = React.useState(false);
  const [toastContent, setToastContent] =
    useState<IToastContent>(defaultToastContent);
  const [showAlert, setShowAlert] = React.useState(false);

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
  const alertify = {
    success: (title: string, message: string) => {
      setToastContent({ title, message, type: ToastType.success });
      setShowAlert(true);
    },
    error: (title: string, message: string) => {
      setToastContent({ title, message, type: ToastType.error });
      setShowAlert(true);
    },
  };

  const handleOnClickPlaylist = useCallback(() => {
    if (!isPlaylisting) {
      router.push(`/manage/${manageTabs.playlists}`);
    }
  }, [isPlaylisting]);

  const handleOnClickActivate = useCallback(() => {
    if (!isActivating) {
      router.push(`/manage/${manageTabs.activate}`);
    }
  }, [isActivating]);

  const loadDeviceProfile = () => {
    if (!tokenService.get()) return;
    apiService
      .getProfile()
      .then((res) => {
        setDeviceInfo({
          ...res,
          expiration: new Date(res.expiration).toLocaleDateString(),
        });
        loadPlaylists();
        loadPaySetting();
      })
      .catch((error) => {
        notification.error("Get Profile", error.message);
        setTimeout(() => {
          // logout the device.
          onLogout();
        }, 3000);
      });
  };

  const loadPlaylists = () => {
    apiService
      .getPlaylists()
      .then((res) => {
        setPlaylists(res);
      })
      .catch((error) => {
        if (error.response.status === 401) {
          setTimeout(() => {
            onLogout();
          }, 1000);
        }
      });
  };

  const loadPaySetting = () => {
    apiService
      .getPaySetting()
      .then((res) => {
        setPaySetting(res);
      })
      .catch((error) => {
        if (error.response.status === 401) {
          setTimeout(() => onLogout(), 1000);
        }
      });
  };

  const onLogout = () => {
    tokenService.remove();
    initDeviceInfo();
    initPlaylists();
    router.push("/manage");
  };

  useEffect(() => {
    if (!!deviceInfo.mac) return;
    loadDeviceProfile();
  }, []);

  useEffect(() => {
    if (isLogging) return;
    const token = tokenService.get();
    if (!token) {
      notification.error("Authentication", "Need to login again!");
      router.push("/manage");
    }
  }, [isLogging]);

  useEffect(() => {
    if (!spResult) return;
    if (spResult === "1") {
      const message = spMessage || "Payment success!";
      alertify.success("Payment", message);
    } else {
      alertify.error("Payment", spMessage || "Payment Failed!");
    }
    setTimeout(() => {
      redirect(pathname);
    }, 3000);
  }, [spResult, spMessage, pathname]);

  return (
    <main className="mt-16 lg:px-20 px-2 pt-8 lg:py-16 overflow-x-hidden">
      {isManaging && <DeviceInfo />}
      <div className="flex mt-3 md:flex-row flex-col gap-4 md:gap-8 relative">
        <HomeMedia className="absolute lg:block hidden rotate-[-7.15deg] -z-10 opacity-30" />
        {isManaging && (
          <div className="flex flex-row md:flex-col gap-[10px] md:gap-[15.35px]">
            <TabButton
              isActive={isPlaylisting}
              text="Playlist"
              onClick={handleOnClickPlaylist}
              size="sm"
            />
            <TabButton
              isActive={isActivating}
              text="Activate"
              onClick={handleOnClickActivate}
              size="sm"
            />
            <Button
              variant="default"
              className="rounded-[11.52px] py-[12px] md:py-[22px] h-auto px-[29.94px] font-semibold text-[13px] md:text-[17px] md:leading-[13px] opacity-50 text-foreground"
              onClick={onLogout}
              size="sm"
            >
              <Logout />
              Logout
            </Button>
          </div>
        )}
        {isActivating && <Activate />}
        {isPlaylisting && <PlaylistTable />}
        {isLogging && <LoginForm />}
      </div>
      <Toast
        open={showToast}
        title={toastContent.title}
        message={toastContent.message}
        type={toastContent.type}
        onClose={() => setShowToast(false)}
      />
      <AlertDialog
        open={showAlert}
        title={toastContent.title}
        message={toastContent.message}
        type={toastContent.type}
        onClose={() => setShowAlert(false)}
      />
    </main>
  );
};

type TabButtonProps = ButtonProps & {
  isActive: boolean;
  text: string;
};

const TabButton: React.FC<TabButtonProps> = ({ isActive, text, ...props }) => {
  return (
    <Button
      variant="default"
      className={cn(
        "rounded-[11.52px] py-[12px] md:py-[22px] h-auto px-[20px] md:px-[29.94px] font-semibold text-[13px] md:text-[17px] md:leading-[13px] text-foreground hover:[box-shadow:0px_5.37px_26.1px_0px_hsla(0,0%,100%,0.12)]",
        {
          "[box-shadow:0px_5.37px_26.1px_0px_hsla(0,0%,100%,0.12)]  border !border-bordered":
            isActive,
          "opacity-50": !isActive,
        }
      )}
      {...props}
    >
      {text}
    </Button>
  );
};

export default Manage;
