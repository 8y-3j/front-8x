import React, { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import paymentService from "@/services/payment.service";
import Toast from "@/components/ui/toast";
import { useDeviceInfo } from "@/contexts/DeviceInfoContext";
import { usePaySetting } from "@/contexts/PaySettingContext";
import { IToastContent, ToastType } from "@/lib/types";

const defaultToastContent: IToastContent = {
  title: "",
  message: "",
  type: ToastType.success,
};

export const Activate = () => {
  const { paySetting } = usePaySetting();
  const { deviceInfo } = useDeviceInfo();
  const [loading, setLoading] = useState(false);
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

  const checkoutStripe = useCallback(
    async (isLocal: boolean) => {
      try {
        setLoading(true);
        const { useSecond } = deviceInfo;
        const session = await paymentService.createStripeSession(
          isLocal,
          useSecond
        );
        window.location = session.url;
      } catch (err: any) {
        if (err?.response) {
          notification.error("Stripe Payment", err.response.data.message);
        } else {
          notification.error("Stripe Payment", err.message);
        }
      } finally {
        setLoading(false);
      }
    },
    [deviceInfo.useSecond]
  );

  const checkoutPayPal: React.MouseEventHandler<
    HTMLButtonElement
  > = async () => {
    try {
      setLoading(true);
      const res = await paymentService.createPayPalSession();
      if (!res.status) throw new Error(res.message);
      window.location.href = res.redirect_to;
    } catch (err: any) {
      if (err.response) {
        notification.error("PayPal payment", err.response.data.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 md:gap-4">
      <div className="bg-background/20 border-ring border gap-2 flex flex-col py-3 px-4 md:py-6 md:px-9 rounded-[8px] [backdrop-filter:blur(13.899999618530273px)]">
        <div className="font-bold md:text-[22px] md:leading-[26px] text-destructive">
          Disclaimer
        </div>
        <div className="flex flex-col gap-2 md:gap-2.5 text-[11px] leading-[24px] md:text-[13px] text-accent-foreground md:leading-[30px]">
          <div className="">
            We don&apos;t provide contents but pure media player. To use our
            player, you have to upload your own playlist. If you have no
            playlist, you can&apos;t use the player anymore so in this case no
            need to pay. Also we are not allowing activation for the users that
            don&apos;t have own playlist.{" "}
          </div>
          <div>
            As each device has an unique Mac address,{" "}
            <span className="text-destructive-foreground underline font-medium">
              a payment is valid for a device only.
            </span>
          </div>
        </div>
      </div>
      <div className="flex gap-1.5 md:gap-2 items-center">
        <div className="text-accent-foreground text-[14px] md:text-[17px] leading-[24px] md:leading-[30px]">
          Price:
        </div>
        <div className="text-destructive-foreground font-semibold text-[13px] md:text-[16px]">
          ${paySetting.price} &#40;For lifetime&#41;
        </div>
      </div>
      <div className="flex flex-col max-w-[43rem] md:mt-16 mt-5 gap-2 md:gap-3 mx-auto justify-center">
        <Button
          className="rounded-xl p-3 md:p-4 h-auto"
          disabled={!paySetting.stripe || loading}
          variant="destructive"
          onClick={() => checkoutStripe(false)}
        >
          {!deviceInfo.useSecond
            ? "Pay with Credit/Debit Card(Global)"
            : "Pay with Credit/Debit Card"}
        </Button>{" "}
        {!deviceInfo.useSecond && (
          <Button
            className="rounded-xl p-3 md:p-4 h-auto"
            disabled={!paySetting.stripe || loading}
            variant="destructive"
            onClick={() => checkoutStripe(true)}
          >
            Pay with Credit/Debit Card(Brazilian)
          </Button>
        )}
        <Button
          className="rounded-xl p-3 md:p-4 h-auto"
          disabled={!paySetting.paypal || loading}
          variant="destructive"
          onClick={checkoutPayPal}
        >
          Pay with PayPal
        </Button>
        <div className="text-center text-destructive font-semibold md:text-[16px] text-[13px] leading-[15px] md:leading-[24px]">
          After you make the payment, please restart the application so that you
          can see your account has been activated.
        </div>
      </div>
      <Toast
        open={showToast}
        title={toastContent.title}
        message={toastContent.message}
        type={toastContent.type}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
};
