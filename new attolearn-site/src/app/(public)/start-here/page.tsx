import Link from "next/link";
import { FEEDBACK_FORM_URL } from "@/constants/support";
import { FamilySignupLink, SignInLink, TryDemoLink } from "@/constants/plans";
import {
  appStoreUrl,
  playStoreUrl,
  quickStartVideoUrl,
} from "@/constants/launch";
import {
  formatPrice,
  getCountryPricing,
  getFourthChildPrice,
} from "@/lib/pricing";

// LR-05 (AA-5926): the public "Start here" page that official social and video profiles link to.
// Prices come from the approved pricing data (AA-6005); store and video links appear only when configured.

const primary =
  "inline-flex items-center justify-center rounded-md bg-[#0e6f7f] px-4 py-2.5 text-sm font-extrabold text-white hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e6f7f]";
const secondary =
  "inline-flex items-center justify-center rounded-md border border-[#007381] px-4 py-2.5 text-sm font-extrabold text-[#0e6f7f] hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e6f7f]";
const card =
  "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6";

const steps = [
  {
    title: "Create your free family account",
    text: "Sign up as a parent and verify your email address. You manage the account and add your children to it.",
  },
  {
    title: "Add your child",
    text: "Add each child with their year level, so practice matches the Australian Curriculum for their year.",
  },
  {
    title: "Start the first practice",
    text: "Your child answers a few short questions. Hints and worked examples help when they get stuck.",
  },
  {
    title: "See how they are going",
    text: "Your parent view shows what your child has practised and what to work on next.",
  },
];

export default function StartHerePage() {
  const au = getCountryPricing("AU");
  const monthly = formatPrice(au.currency, au.family.monthly);
  const annual = formatPrice(au.currency, au.family.annual);
  const extraChild = formatPrice(au.currency, getFourthChildPrice("AU"));
  const hasApp = Boolean(appStoreUrl || playStoreUrl);

  return (
    <section className="bg-white">
      <div className="site-container py-10 sm:py-14">
        <p className="text-sm font-extrabold uppercase tracking-wide text-[#0e6f7f]">
          Start here
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Getting started with AttoLearn
        </h1>
        <p className="mt-4 max-w-3xl text-base text-slate-700">
          AttoLearn gives your child short, adaptive practice matched to their
          year level, with hints when they need them. You see their progress and
          decide who else, such as a tutor, can see it.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/join" className={primary}>
            Choose how to join
          </Link>
          <a href={FamilySignupLink} className={primary}>
            Create a free family account
          </a>
          <a href={SignInLink} className={secondary}>
            Sign in
          </a>
          <a href={TryDemoLink} className={secondary}>
            Try a practice question
          </a>
        </div>
      </div>

      <div className="site-container grid grid-cols-1 gap-6 pb-14 lg:grid-cols-2">
        <section className={card} aria-labelledby="start-steps">
          <h2
            id="start-steps"
            className="text-xl font-extrabold text-slate-900"
          >
            Four steps to the first practice
          </h2>
          <ol className="mt-4 space-y-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-3">
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0e6f7f] text-sm font-extrabold text-white"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-extrabold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-700">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          {quickStartVideoUrl ? (
            <a
              href={quickStartVideoUrl}
              className={`${secondary} mt-5`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch the quick-start video
            </a>
          ) : null}
        </section>

        <section className={card} aria-labelledby="start-prices">
          <h2
            id="start-prices"
            className="text-xl font-extrabold text-slate-900"
          >
            Family price in Australia
          </h2>
          <ul className="mt-4 divide-y divide-slate-200 text-sm text-slate-700">
            <li className="flex items-center justify-between py-3">
              <span>Family package, monthly</span>
              <strong className="text-slate-900">{monthly} / month</strong>
            </li>
            <li className="flex items-center justify-between py-3">
              <span>Family package, yearly</span>
              <strong className="text-slate-900">{annual} / year</strong>
            </li>
            <li className="flex items-center justify-between py-3">
              <span>Each child after the third</span>
              <strong className="text-slate-900">{extraChild} / month</strong>
            </li>
          </ul>
          <p className="mt-3 text-sm text-slate-700">
            One household price covers up to three children. Creating an account
            is free.{" "}
            <Link
              href="/pricing"
              className="font-semibold text-[#0e6f7f] underline"
            >
              See all plans and prices
            </Link>
          </p>
        </section>

        <section id="start-devices" className={card} aria-labelledby="start-devices-heading">
          <h2
            id="start-devices-heading"
            className="text-xl font-extrabold text-slate-900"
          >
            Where to use AttoLearn
          </h2>
          <p className="mt-3 text-sm text-slate-700">
            Use AttoLearn in a web browser on a computer, tablet or phone. Your
            account, children and progress are the same everywhere you sign in.
          </p>
          {hasApp ? (
            <>
              <p className="mt-3 text-sm text-slate-700">
                You can also download the AttoLearn app for phones and tablets
                and sign in with the same account.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                {appStoreUrl ? (
                  <a
                    href={appStoreUrl}
                    className={secondary}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download on the App Store
                  </a>
                ) : null}
                {playStoreUrl ? (
                  <a
                    href={playStoreUrl}
                    className={secondary}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get it on Google Play
                  </a>
                ) : null}
              </div>
            </>
          ) : null}
        </section>

        <section className={card} aria-labelledby="start-help">
          <h2 id="start-help" className="text-xl font-extrabold text-slate-900">
            Need help?
          </h2>
          <p className="mt-3 text-sm text-slate-700">
            Read the common questions, or send us a message. You choose whether
            we reply by email, WhatsApp or not at all. Please don&apos;t include
            passwords, payment card details or information about a child.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a href={FEEDBACK_FORM_URL} className={primary}>
              Get help or send feedback
            </a>
            <Link href="/faq" className={secondary}>
              Common questions
            </Link>
          </div>
        </section>

        <section
          className={`${card} lg:col-span-2`}
          aria-labelledby="start-invited"
        >
          <h2
            id="start-invited"
            className="text-xl font-extrabold text-slate-900"
          >
            Were you sent an invitation link?
          </h2>
          <p className="mt-3 text-sm text-slate-700">
            If an AttoLearn family sent you their personal invitation link, open
            that link rather than signing up here. It keeps the invitation while
            you create your account or sign in, and your Family plan then shows
            what it gives you before you confirm.
          </p>
        </section>
      </div>
    </section>
  );
}
