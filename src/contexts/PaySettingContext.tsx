"use client";
import { createContext, ReactNode, useContext, useState } from "react";
import type { IPaySetting } from "@/lib/types";

const paySettingDefaultValue: IPaySetting = {
  currency: "USD",
  price: 0,
  paypal: false,
  stripe: false,
};

export interface IPaySettingContext {
  paySetting: IPaySetting;
  setPaySetting: (setting: IPaySetting) => void;
}

export const paySettingContextDefaultValue: IPaySettingContext = {
  paySetting: paySettingDefaultValue,
  setPaySetting: () => {},
};

export const PaySettingContext = createContext<IPaySettingContext>(
  paySettingContextDefaultValue
);

export function usePaySetting() {
  return useContext(PaySettingContext);
}

type Props = {
  children: ReactNode;
};

export function PaySettingProvider({ children }: Props) {
  const [paySetting, setPaySetting] = useState<IPaySetting>(
    paySettingDefaultValue
  );

  return (
    <PaySettingContext.Provider value={{ paySetting, setPaySetting }}>
      {children}
    </PaySettingContext.Provider>
  );
}
