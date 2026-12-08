"use client";

import { useMemo } from "react";
import { FEEDBACK_FORM_URL } from "@/constants/support";

export default function ContactPage() {
  const addresses = useMemo(
    () => [
      {
        country: "Australia",
        address: "96B Hale Road, Wembley Downs, PERTH WA 6019, Australia",
      },
      {
        country: "Thailand",
        address:
          "976/28 Future Point Mini Office Complex Rama 9 Road, Bangkok, Thailand",
      },
      {
        country: "United States of America",
        address: "7038 Levelcross Ln, 28269, Charlotte, NC, USA",
      },
      {
        country: "Pakistan",
        address: "13-A Commercial, Gulshan-E-Lahore, Pakistan, 54000",
      },
    ],
    []
  );

  const mapAddress = addresses[0].address;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    mapAddress
  )}&output=embed`;

  return (
    <section className="bg-white mt-4">
      {/* Map */}
      <div className="site-container mb-8">
        <iframe
          title="Attobility Location Map"
          className="h-75 w-full border-0"
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <div className="site-container pb-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Info */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              {/* Address */}
              <div className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0e6f7f] text-white">
                  📍
                </span>

                <div className="flex-1">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Address
                  </h3>

                  <div className="mt-4 space-y-3 text-sm text-slate-700">
                    {addresses.map((a) => (
                      <div key={a.country}>
                        <p className="text-black font-bold text-base">
                          {a.country}
                        </p>
                        <p className="mt-1">{a.address}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="mt-6 flex items-start gap-3">
                <span className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0e6f7f] text-white">
                  ✉️
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Email Us
                  </h3>
                  <a
                    href="mailto:info@attolearn.com"
                    className="mt-2 block text-sm font-semibold text-[#0e6f7f] hover:underline"
                  >
                    info@attolearn.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: help and feedback */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-extrabold text-slate-900">Get help or send feedback</h2>
              <p className="mt-3 text-sm text-slate-700">
                Use our help and feedback form for questions, problems or ideas. You choose whether we reply by email,
                WhatsApp or not at all, and you can send feedback without giving any contact details.
              </p>
              <p className="mt-3 text-sm text-slate-700">
                Please don&apos;t include passwords, sign-in codes, payment card details or information about a child.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={FEEDBACK_FORM_URL}
                  className="inline-flex items-center justify-center rounded-md bg-[#0e6f7f] px-4 py-2.5 text-sm font-extrabold text-white hover:opacity-95"
                >
                  Open the help and feedback form
                </a>
                <a
                  href="mailto:info@attolearn.com"
                  className="inline-flex items-center justify-center rounded-md border border-[#007381] px-4 py-2.5 text-sm font-extrabold text-[#0e6f7f] hover:bg-slate-50"
                >
                  Email info@attolearn.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
