// Single source of truth for all checkout & service links across every SEO/GEO landing page.
// Replace the placeholder URLs below with your live Payhip, itch.io, Fiverr, and Upwork links.
window.AIRGAP_LINKS = {
  payhipSuite: "https://payhip.com/b/I5ytZ",
  payhipPdf: "https://payhip.com/b/0dhqB",
  itchIo: "https://robinkm0526.itch.io/airgap-privacy-suite",
  fiverrInvoiceGig: "https://www.fiverr.com/robinkmzhao/build-an-n8n-ai-automation-workflow-for-invoice-and-pdf-data-extraction",
  upworkProfile: "https://www.upwork.com/freelancers/~01d3d1f06d414e53ca",
  cnXianyuNote: "https://github.com/hxiuying960-eng/airgap-privacy-suite"
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    if (key && window.AIRGAP_LINKS[key]) {
      el.setAttribute("href", window.AIRGAP_LINKS[key]);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });
});
