"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const
    }
  }
};

function GoogleReviews() {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const place = process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID;
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  useEffect(() => {
    if (status !== "loading") return;
    const timer = window.setTimeout(() => setStatus("error"), 15000);
    return () => window.clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    const container = host.current;
    if (!ready || !container || !place) return;
    const details = document.createElement("gmp-place-details");
    const request = document.createElement("gmp-place-details-place-request");
    request.setAttribute("place", place);
    details.style.width = "100%";
    details.addEventListener("gmp-load", () => setStatus("loaded"));
    details.addEventListener("gmp-error", () => setStatus("error"));
    details.append(request, document.createElement("gmp-place-name"),
      document.createElement("gmp-place-rating"), document.createElement("gmp-place-reviews"));
    container.replaceChildren(details);
    return () => details.remove();
  }, [ready, place]);

  if (!key || !place) return <p>Google reviews are currently unavailable.</p>;
  return (
    <>
      <Script
        id="academy-google-places"
        src={`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&libraries=places&v=weekly`}
        onReady={() => setReady(true)}
        onError={() => setStatus("error")}
      />
      <div role="status">
        {status === "loading" && "Loading Google reviews…"}
        {status === "error" && "Unable to load Google reviews. Please try again later."}
      </div>
      <div ref={host} />
    </>
  );
}

export function ReviewsSection() {
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section, { once: true });
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section
      ref={section}
      id="reviews"
      aria-labelledby="reviews-heading"
      style={{
        position: "relative",
        overflow: "hidden",
        scrollMarginTop: "5.5rem",
        background:
          "linear-gradient(180deg, rgba(8,17,29,1) 0%, rgba(10,22,36,0.98) 100%)"
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 14% 18%, rgba(127,193,255,0.12), transparent 24%), radial-gradient(circle at 85% 80%, rgba(246,193,91,0.1), transparent 24%), linear-gradient(180deg, rgba(255,255,255,0.018), transparent 16%)",
          pointerEvents: "none"
        }}
      />

      <motion.div
        initial={reducedMotion ? false : "hidden"}
        whileInView={reducedMotion ? undefined : "visible"}
        viewport={{ once: true, amount: "some" }}
        variants={reducedMotion ? undefined : containerVariants}
        className="reviews-section-inner"
        style={{
          width: "min(1140px, calc(100% - 2rem))",
          margin: "0 auto",
          padding: "5.5rem 0 6rem",
          position: "relative",
          zIndex: 1
        }}
      >
        <motion.div
          variants={reducedMotion ? undefined : itemVariants}
          className="reviews-header"
          style={{
            maxWidth: "45rem",
            display: "grid",
            gap: "0.9rem",
            marginBottom: "2rem"
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#f6c15b",
              fontSize: "0.82rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase"
            }}
          >
            Student Feedback
          </p>

          <h2
            id="reviews-heading"
            style={{
              margin: 0,
              color: "#eff6ff",
              fontSize: "clamp(2.35rem, 4.5vw, 3.95rem)",
              lineHeight: 0.98,
              textWrap: "balance"
            }}
          >
            Real Reviews from Learner Drivers
          </h2>
        </motion.div>

        <div style={{ minHeight: "12rem", color: "#eff6ff" }}>
          {visible && <GoogleReviews />}
        </div>
      </motion.div>
    </section>
  );
}
