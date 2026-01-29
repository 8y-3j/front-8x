import React from "react";
import { appConfig as config, email } from "@/lib/utils";
import { metadata as defaultMetadata } from "@/app/layout";
import { Metadata } from "next";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Terms & Conditions",
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Terms & Conditions",
  },
};

const TermsAndConditions = () => {
  return (
    <div className="bg-background mt-10 text-foreground p-6 md:p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
        Terms and Conditions
      </h1>
      <p className="mb-4">
        Greetings from <strong>{config.appName}</strong>. {config.appName} is
        owned by {config.companyName}. Your use of our websites, services, and
        applications is controlled by these terms and conditions. You accept
        these conditions by using our platform or accessing it. If you do not
        agree, then do not use our services.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Storage of Device Information
      </h2>
      <p className="mb-4">
        To enhance user experience and provide seamless access to our features,
        we securely store your device key and password. This allows you to stay
        logged in, avoid repeated authentication prompts, and improve the
        overall usability of our application. We take data security seriously
        and implement industry-standard encryption and security measures to
        protect your stored credentials. Your information is never shared with
        third parties and is only used to facilitate secure and convenient
        access to your account. By using our services, you acknowledge and
        consent to the secure storage of your device key and password for the
        purpose of improving your user experience. If you wish to opt out, you
        can manage your preferences in the app settings or contact our support
        team for assistance.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Use of Services
      </h2>
      <ul className="list-disc list-inside mb-4">
        <li>
          Only personal, non-commercial use is permitted for our services.
        </li>
        <li>
          You are not allowed to distribute content acquired through{" "}
          <strong>{config.appName}</strong> or share your account.
        </li>
        <li>
          It is strictly forbidden to access, change, or interfere with our
          platform without authorization.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Subscription and Payments
      </h2>
      <p className="mb-4">
        A subscription with recurring payments can be necessary for certain
        functionality. We will provide you advance notice of any price changes,
        but fees are subject to change. Services may be suspended or terminated
        for nonpayment.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Content and Intellectual Property
      </h2>
      <p className="mb-4">
        {config.appName} owns or has a license for all content, including text,
        pictures, and videos. No content can be copied, changed, or distributed
        without our permission.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Termination
      </h2>
      <p className="mb-4">
        In case you engage in illegal use of our site or breach these terms, we
        exercise the right to suspend or terminate your access.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Limitation of Liability
      </h2>
      <p className="mb-4">
        {config.appName} waives any responsibility for incidental,
        consequential, direct, and indirect damages brought about by your access
        and use of our services.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Changes to Terms
      </h2>
      <p className="mb-4">
        These terms and conditions can be changed at any moment. You prove your
        acceptance of the revised terms by continued use of our services after
        changes.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Contact Information
      </h2>
      <p>
        Contact us at{" "}
        <a href={`mailto:${email}`} className="text-card-foreground underline">
          {email}
        </a>{" "}
        in case of any concerns regarding these terms and conditions.
      </p>
    </div>
  );
};

export default TermsAndConditions;
