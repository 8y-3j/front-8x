import React from "react";
import { email } from "@/lib/utils";
import { metadata as defaultMetadata } from "@/app/layout";
import { Metadata } from "next";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Privacy Policy",
  openGraph: {
    ...defaultMetadata.openGraph,
    title: "Privacy Policy",
  },
};

const PrivacyPolicy = () => {
  return (
    <div className="bg-background text-foreground p-6 mt-10 md:p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
        Privacy Policy
      </h1>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Children's Privacy
      </h2>
      <p className="mb-4">
        Children less than 13 are not supposed to use our applications. We do
        not knowingly collect personally identifiable information from children.
        Any personal data transmitted to us by a child under the age of thirteen
        will be eradicated from our servers upon receipt. If you believe your
        child has provided us with data, please contact us as a parent or
        guardian.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        User Rights and Choices
      </h2>
      <p className="mb-4">
        Users have the right to request access to the data we collect, request
        deletion of stored data, and opt out of non-essential data collection if
        applicable. To exercise these rights, please contact us via our support
        channel.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Data Retention
      </h2>
      <p className="mb-4">
        We retain only the necessary information to deliver our services, comply
        with legal obligations, resolve disputes, and enforce agreements. After
        this period, data is either anonymized or securely erased.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        User Responsibilities
      </h2>
      <p className="mb-4">
        Users are responsible for keeping their login credentials private and
        ensuring the security of their devices. We recommend enabling security
        features on your device and using strong passwords.
      </p>

      <h2 className="text-2xl font-semibold text-secondary-foreground mt-6">
        Contact Information
      </h2>
      <p>
        If you have any concerns regarding this Privacy Policy, please contact
        us at{" "}
        <a href={`mailto:${email}`} className="text-card-foreground underline">
          {email}
        </a>
        .
      </p>
    </div>
  );
};

export default PrivacyPolicy;
