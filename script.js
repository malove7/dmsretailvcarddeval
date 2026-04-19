/* ============================================================
   DMS Retail VBC — Interactions
   - vCard generation & download (.vcf)
   - Native share / fallback
   - QR code modal
   - Toast notifications
   ============================================================ */

(function () {
  "use strict";

  const SITE_URL = (typeof window !== "undefined" && window.location && window.location.href)
    ? window.location.href.split("#")[0]
    : "https://dmsretail.in";

  // Set current year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -------------------- vCard builder -------------------- */
  function buildVCard() {
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Retail;DMS;;;",
      "FN:DMS Retail",
      "ORG:DMS Retail",
      "TITLE:Wholesale Organza, Potli & Jute Bags",
      "TEL;TYPE=WORK,VOICE:+918000853420",
      "TEL;TYPE=CELL:+918000853420",
      "EMAIL;TYPE=WORK:dmsretailltd@outlook.com",
      "URL:https://dmsretail.in",
      "ADR;TYPE=WORK:;;Sarvamangal Complex F104, above SBI Bank, Pankaj Society, Bhatta, Paldi;Ahmedabad;Gujarat;380007;India",
      "NOTE:India's leading wholesale supplier of organza, potli, jute bags and packaging solutions. 500+ varieties from ₹4/piece.",
      "X-SOCIALPROFILE;TYPE=instagram:https://www.instagram.com/dmsretail",
      "X-SOCIALPROFILE;TYPE=facebook:https://www.facebook.com/share/19FzxP2mmk/",
      "X-SOCIALPROFILE;TYPE=amazon:https://www.amazon.in/stores/DMS+RETAIL/page/D1DEED3E-848B-4E15-9FF3-EEC7990FE114",
      "X-SOCIALPROFILE;TYPE=meesho:https://www.meesho.com/RetailDMS",
      "X-SOCIALPROFILE;TYPE=indiamart:https://www.indiamart.com/dms-retail-ahmedabad/",
      "END:VCARD"
    ];
    return lines.join("\r\n");
  }

  function downloadVCard() {
    const vcf = buildVCard();
    const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "DMS-Retail.vcf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Contact saved to your device");
  }

  /* -------------------- Share -------------------- */
  async function shareCard() {
    const shareData = {
      title: "DMS Retail — Wholesale Bags",
      text: "DMS Retail — India's trusted wholesale supplier of organza, potli & jute bags. Save my contact:",
      url: SITE_URL
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        showToast("Shared!");
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    // Fallback: WhatsApp share
    const waUrl =
      "https://wa.me/?text=" +
      encodeURIComponent(shareData.text + " " + shareData.url);
    window.open(waUrl, "_blank", "noopener");
  }

  /* -------------------- QR Modal -------------------- */
  const qrBtn = document.getElementById("qrBtn");
  const qrModal = document.getElementById("qrModal");
  const qrClose = document.getElementById("qrClose");
  const qrImage = document.getElementById("qrImage");
  const qrUrlEl = document.getElementById("qrUrl");

  function openQR() {
    qrUrlEl.textContent = SITE_URL;
    qrImage.innerHTML = "";

    if (typeof QRCode !== "undefined" && QRCode.toCanvas) {
      const canvas = document.createElement("canvas");
      QRCode.toCanvas(
        canvas,
        SITE_URL,
        {
          width: 260,
          margin: 1,
          color: { dark: "#0b1f3a", light: "#ffffff" },
          errorCorrectionLevel: "M"
        },
        function (err) {
          if (err) {
            qrImage.innerHTML = '<p style="color:#999;font-size:13px;">Unable to generate QR.</p>';
            return;
          }
          qrImage.appendChild(canvas);
        }
      );
    } else {
      // Fallback — use a public QR image as a last resort
      const img = document.createElement("img");
      img.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=" +
        encodeURIComponent(SITE_URL);
      img.alt = "QR code for DMS Retail";
      qrImage.appendChild(img);
    }

    qrModal.classList.add("open");
    qrModal.setAttribute("aria-hidden", "false");
  }

  function closeQR() {
    qrModal.classList.remove("open");
    qrModal.setAttribute("aria-hidden", "true");
  }

  if (qrBtn) qrBtn.addEventListener("click", openQR);
  if (qrClose) qrClose.addEventListener("click", closeQR);
  if (qrModal)
    qrModal.addEventListener("click", function (e) {
      if (e.target === qrModal) closeQR();
    });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeQR();
  });

  /* -------------------- Toast -------------------- */
  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* -------------------- Bindings -------------------- */
  const saveBtn = document.getElementById("saveContactBtn");
  const shareBtn = document.getElementById("shareBtn");
  if (saveBtn) saveBtn.addEventListener("click", downloadVCard);
  if (shareBtn) shareBtn.addEventListener("click", shareCard);

  /* -------------------- PWA-ish: smooth scroll on anchor -------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();
