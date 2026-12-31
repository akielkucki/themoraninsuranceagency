import type { ReactNode } from "react";
import { PhoneLink } from "@/components/PhoneLink";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy Policy",
  "What The Moran Insurance Agency collects about its clients, who it shares that information with and how it protects it.",
);

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-10">
      <h2 className="type-h3">{title}</h2>
      <div className="mt-4 flex flex-col gap-4">{children}</div>
    </section>
  );
}

const list = "flex list-disc flex-col gap-2 pl-6";

export default function PrivacyPage() {
  return (
    <div className="container-page pt-16 pb-18 lg:pb-28">
      <h1 className="type-display">Privacy policy</h1>
      <p className="type-lead measure mt-6">
        This page explains what {site.name} collects about you, who we share it
        with and how we protect it. As part of the financial services industry, we
        follow federal and state privacy laws.
      </p>
      <div className="mt-16 flex max-w-160 flex-col gap-10">
        <Section title="What we collect">
          <ul className={list}>
            <li>
              What you give us on applications and other forms, such as your name,
              address, Social Security number and date of birth.
            </li>
            <li>
              Your history with us, such as claims and payments.
            </li>
            <li>
              What we receive from consumer reporting agencies, such as a driving
              record or an insurance score.
            </li>
          </ul>
        </Section>
        <Section title="What this website collects">
          <p>
            The quote form asks for your name, phone number, email address, ZIP
            code, the coverage you want, how to contact you and an optional
            message. We use it to answer your request. The form sends it to the
            agency by email, through an email delivery service.
          </p>
          <p>
            Please don’t put your Social Security number, driver’s license number
            or date of birth in the form.
          </p>
        </Section>
        <Section title="Who we share it with">
          <p>
            We share information about current and former clients with companies
            outside the agency only as the law allows. For example, we may share
            what is listed above with insurance companies to get you a quote,
            place or renew a policy, or service one you have.
          </p>
        </Section>
        <Section title="How we protect it">
          <ul className={list}>
            <li>
              We don’t give your information over the phone to anyone else, such as
              a car dealer, an estranged spouse or a relative, unless the named
              insured has given us express permission.
            </li>
            <li>
              Without that permission, we don’t leave private details in a
              voicemail, or send Social Security or driver’s license numbers by
              mail, fax or email.
            </li>
            <li>
              Only employees who need your information to serve you can see it. Any
              employee who shares it improperly is disciplined.
            </li>
            <li>
              We use secure internet and email providers for electronic messages.
            </li>
          </ul>
          <p>We keep checking how well this policy works.</p>
        </Section>
        <Section title="Questions">
          <p>
            Call <PhoneLink className="text-link text-green" />, email{" "}
            <a href={`mailto:${site.email}`} className="text-link text-green">
              {site.email}
            </a>{" "}
            or write to PO Box {site.address.poBox}, {site.address.city},{" "}
            {site.address.state} {site.address.zip}.
          </p>
        </Section>
      </div>
    </div>
  );
}
