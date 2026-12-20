// Shows the page in French, English or Hebrew.
// Order: ?lang= in the address, then the browser's language, then English.
(function () {
  const supported = ["fr", "en", "he"];
  const fromAddress = new URLSearchParams(location.search).get("lang");
  const fromBrowser = (navigator.languages || [navigator.language || "en"])
    .map((l) => l.slice(0, 2).toLowerCase())
    .map((l) => (l === "iw" ? "he" : l))
    .find((l) => supported.includes(l));
  let current = supported.includes(fromAddress) ? fromAddress : fromBrowser || "en";

  function show(lang) {
    current = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
    document.querySelectorAll("[data-lang]").forEach((el) => {
      el.classList.toggle("shown", el.dataset.lang === lang);
    });
    document.querySelectorAll("nav.langs button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.set === lang));
    });
    const title = document.querySelector(`[data-title-${lang}]`);
    if (title) document.title = title.getAttribute(`data-title-${lang}`);
    // Keep the language when following links to the other pages.
    document.querySelectorAll("a[data-keep-lang]").forEach((a) => {
      const url = new URL(a.getAttribute("href"), location.href);
      url.searchParams.set("lang", lang);
      a.href = url.pathname + url.search;
    });
    document.dispatchEvent(new CustomEvent("duo-lang", { detail: lang }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("nav.langs button").forEach((b) => {
      b.addEventListener("click", () => show(b.dataset.set));
    });
    show(current);
  });
})();
