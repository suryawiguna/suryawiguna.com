// log the pageview with their URL
export const pageview = (url) => {
  window.gtag("config", process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS, {
    page_path: url,
  });
};

// log specific events happening.
export const event = ({ action, params }) => {
  // Missing when the analytics script is blocked. Tracking must never break
  // the thing being tracked.
  window.gtag?.("event", action, params);
};
