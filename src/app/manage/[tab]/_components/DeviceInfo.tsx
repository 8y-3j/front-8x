"use client";
import React from "react";
import { useDeviceInfo } from "@/contexts/DeviceInfoContext";

export const DeviceInfo = () => {
  const { deviceInfo } = useDeviceInfo();

  return (
    <div className="items-end text-accent-foreground text-[15px] leading-[30px] flex flex-col">
      <div>
        <span>Mac Address: </span>
        <span className="font-semibold leading-[30px] text-destructive-foreground">
          {deviceInfo.mac}
        </span>
      </div>
      <div>
        <span>Status: </span>
        <span className="font-semibold leading-[30px] text-destructive-foreground">
          {deviceInfo.isActive ? "Active" : "Inactive"}
        </span>
      </div>
      <div>
        <span>Expiration: </span>
        <span className="font-semibold leading-[30px] text-destructive-foreground">
          {deviceInfo.expiration}
        </span>
      </div>
    </div>
  );
};
