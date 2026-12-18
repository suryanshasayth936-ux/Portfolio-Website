"use client";

import { Check, Copy, Mail, Phone, Send, Stamp } from "lucide-react";
import { FormEvent, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { TornScrap } from "./TornScrap";

export function Contact() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Dispatch from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section
      id="landmark-dispatch"
      className="flex h-full w-[94vw] max-w-[800px] shrink-0 flex-col overflow-y-auto px-4 sm:px-6"
    >
      <div className="my-auto py-2">
        <TornScrap variant="a" withStain withPin className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-ink/45 pb-2.5">
          <div>
            <p className="font-antique text-sm italic text-orange-deep">
              VI. Journey&apos;s End · Carrier Post
            </p>
            <h2 className="font-display text-2xl font-bold tracking-wide text-ink sm:text-[1.75rem]">
              Send a Dispatch
            </h2>
          </div>

          {/* Crimson Wax Seal */}
          <div
            aria-hidden="true"
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#2c1b0e] bg-wax text-[#f6ead4] shadow-[0_3px_0_#120804]"
          >
            <Stamp className="h-5 w-5" />
          </div>
        </div>

        {/* Fixed Two-Column Postcard Grid (minmax(220px, 1fr) 1.3fr, gap-8, min-w-0) */}
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-[minmax(220px,1fr)_1.3fr] md:gap-8">
          {/* Postcard Coordinates & Clean Short Socials */}
          <div className="flex min-w-0 flex-col justify-between space-y-3">
            <div className="min-w-0">
              <span className="font-mono text-[10px] font-bold uppercase text-ink-muted">
                Direct Courier
              </span>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all font-mono text-xs font-bold text-ink hover:text-orange-deep"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="ribbon-stamp-btn inline-flex shrink-0 cursor-pointer items-center gap-1 py-0.5 font-mono text-[10px] font-bold"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-moss" aria-hidden="true" />
                      <span className="text-moss">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-orange-deep" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-ink">
              <Phone className="h-3.5 w-3.5 text-orange-deep" aria-hidden="true" />
              <a href={`tel:${profile.phone}`} className="hover:text-orange-deep">
                {profile.phone}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-dashed border-ink/35 pt-3 text-xs">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono font-bold text-ink transition-colors hover:text-orange-deep"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub ↗</span>
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono font-bold text-ink transition-colors hover:text-orange-deep"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn ↗</span>
              </a>
            </div>

            <p className="pt-1 font-antique text-xs italic text-ink-faint">
              © 2026 {profile.name}
            </p>
          </div>

          {/* Handwritten Ink Postcard Form */}
          <form onSubmit={handleSubmit} noValidate className="min-w-0 space-y-2.5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[0.82fr_1.18fr]">
              <div className="min-w-0">
                <label
                  htmlFor="dispatch-name"
                  className="block font-display text-[11px] font-bold uppercase text-ink"
                >
                  Name
                </label>
                <input
                  id="dispatch-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Your name"
                  className="mt-1 w-full min-w-0 border-b-2 border-ink/50 bg-transparent px-1 py-1 text-sm text-ink placeholder:text-ink-faint focus:border-orange-deep focus:outline-none"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="dispatch-email"
                  className="block font-display text-[11px] font-bold uppercase text-ink"
                >
                  Email
                </label>
                <input
                  id="dispatch-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="you@example.com"
                  className="mt-1 w-full min-w-0 border-b-2 border-ink/50 bg-transparent px-1 py-1 text-sm text-ink placeholder:text-ink-faint focus:border-orange-deep focus:outline-none"
                />
              </div>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="dispatch-message"
                className="block font-display text-[11px] font-bold uppercase text-ink"
              >
                Dispatch Message
              </label>
              <textarea
                id="dispatch-message"
                name="message"
                rows={2}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Share internship opportunities, ideas, or collaborations..."
                className="mt-1 w-full min-w-0 resize-none border-b-2 border-ink/50 bg-transparent px-1 py-1 text-sm text-ink placeholder:text-ink-faint focus:border-orange-deep focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="submit"
                className="amber-seal-btn inline-flex cursor-pointer items-center gap-2 px-4 py-2 font-display text-xs font-bold tracking-wider uppercase"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Dispatch Letter
              </button>

              {status === "error" && (
                <p role="alert" className="font-mono text-[11px] font-bold text-wax">
                  Please fill in name, email, and message.
                </p>
              )}
              {status === "sent" && (
                <p
                  role="status"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-moss"
                >
                  <Mail className="h-3 w-3" aria-hidden="true" />
                  Opening mail client...
                </p>
              )}
            </div>
          </form>
        </div>
      </TornScrap>
      </div>
    </section>
  );
}
