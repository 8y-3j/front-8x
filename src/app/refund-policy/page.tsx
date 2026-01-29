import React from "react";
import { appConfig as config, email } from "@/lib/utils";
import { metadata as defaultMetadata } from "@/app/layout";
import { Metadata } from "next";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Refund Policy",
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Refund Policy",
  },
};

const RefundPolicy = () => {
  return (
    <div className="bg-background mt-10 text-foreground p-6 md:p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
        Refund Policy
      </h1>
      <p className="mb-4">
        At "{config.appName}" App, we hope that you would be absolutely happy
        and satisfied with your purchase. Feel free to contact us should you
        have any sales or technical questions. We would however be more than
        glad to assist you in setting things right should you feel that the
        service that you have bought is not what suits you best and you have
        already attempted to correct the issue with our support team.
      </p>

      <p className="mb-4">
        You can use the app for free for three days. Do not make a payment if
        you have technical issues; this will not resolve the issue.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Important Information Regarding Order Refunds and Cancellations
      </h2>
      <ul className="list-disc list-inside mb-4">
        <li>
          Before you pay for the app, make sure to use the three-day free trial.
          Only make payments if you're happy.
        </li>
        <li>
          Order cancellation isn't allowed without a good reason. Ordering by
          mistake or simply changing your mind are not good enough excuses.
        </li>
        <li>After the order date, you have seven days to seek a refund.</li>
      </ul>

      <p className="mb-4">
        If you would like a refund, please email us at{" "}
        <a href={`mailto:${email}`} className="text-card-foreground underline">
          {email}
        </a>{" "}
        or open a support ticket on this website. Include screenshots and your
        complete payment receipt, along with an overview of your request.
      </p>

      <p className="mb-4">
        It may take one to twenty days for us to start processing your refund.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Contact Us
      </h2>
      <p>
        If you still have questions or if you want to proceed with the refund,
        please log into your online account and open a support ticket. You can
        also email us at{" "}
        <a href={`mailto:${email}`} className="text-card-foreground underline">
          {email}
        </a>{" "}
        with your order receipt and your <strong>{config.appName}</strong>{" "}
        device ID (which can be found on the dashboard). As quickly as possible,
        a member of our support staff will respond.
      </p>
    </div>
  );
};

export default RefundPolicy;
