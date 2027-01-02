"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";

import { GOOGLE_TAG_IDS } from "@/lib/tracking";

type Answer = "yes" | "no" | "none" | "loading";

const STORAGE_KEY = "mp-cookies";

const listeners = new Set<() => void>();
let currentAnswer: Answer | null = null;

function getAnswer(): Answer {
  if (currentAnswer === null) {
    currentAnswer = "none";

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);

      if (saved === "yes" || saved === "no") {
        currentAnswer = saved;
      }
    } catch {
      /* The browser does not allow storage: ask again next time. */
    }
  }

  return currentAnswer;
}

function saveAnswer(answer: "yes" | "no"): void {
  currentAnswer = answer;

  try {
    window.localStorage.setItem(STORAGE_KEY, answer);
  } catch {
    /* The answer then counts only for this visit. */
  }

  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => listeners.delete(listener);
}

/** Google is loaded only after the visitor says yes. */
export default function CookieQuestion(): React.JSX.Element | null {
  const answer = useSyncExternalStore<Answer>(
    subscribe,
    getAnswer,
    () => "loading",
  );

  if (GOOGLE_TAG_IDS.length === 0 || answer === "loading" || answer === "no") {
    return null;
  }

  if (answer === "yes") {
    return (
      <>
        <Script id="google-tag-start">
          {`window.dataLayer=window.dataLayer||[];
window.gtag=function(){window.dataLayer.push(arguments)};
gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());
${GOOGLE_TAG_IDS.map((id) => `gtag('config','${id}');`).join("\n")}`}
        </Script>
        <Script
          id="google-tag"
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_IDS[0]}`}
        />
      </>
    );
  }

  const button =
    "min-h-10 flex-1 rounded-lg border border-primary px-4 text-sm font-semibold";

  return (
    <section
      data-cookie-question
      aria-label="Cookies"
      className="fixed inset-x-3 bottom-[80px] z-[95] rounded-xl border border-border bg-card p-3 shadow-lg sm:left-auto sm:right-4 sm:w-[360px] lg:bottom-4"
    >
      <p className="text-xs leading-5 text-text-secondary">
        Can we use Google cookies to count visits from ads?{" "}
        <Link
          href="/privacy-policy"
          prefetch={false}
          className="font-semibold text-primary underline underline-offset-2"
        >
          Read more
        </Link>
      </p>
      <div className="mt-2 flex gap-3">
        <button
          type="button"
          onClick={() => saveAnswer("no")}
          className={`${button} text-primary`}
        >
          No
        </button>
        <button
          type="button"
          onClick={() => saveAnswer("yes")}
          className={`${button} text-primary`}
        >
          Yes
        </button>
      </div>
    </section>
  );
}
