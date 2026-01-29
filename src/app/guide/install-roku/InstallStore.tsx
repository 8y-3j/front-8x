import React from "react";
import { appConfig as config, cn } from "@/lib/utils";

const InstallRokuFromStore = ({
  className,
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn(className)}>
      <p>
        Step1: Press the <strong>Home</strong> button on your Roku remote. This
        will bring your back to the main screen where you can access all your
        options.
      </p>
      <p>
        Step2: Use the search feature. Type "{config.appName}"". If your device
        doesn't support search feature, navigate to "Streaming Channels", and
        select "More Apps" category. Scroll down and select {config.appName}.
      </p>
      <p>
        Step 3: Once your find the app, select it from the list. Click{" "}
        <strong>Add app</strong>. Wait a few seconds while Roku installs the
        app.
      </p>
      <p>
        Step 4: After installation, select <strong>Go to app</strong> to launch
        the app immediately. You can also find it later on your Home screen.
      </p>
    </div>
  );
};

export default InstallRokuFromStore;
