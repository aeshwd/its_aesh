document.addEventListener("DOMContentLoaded", () => {
  // 1. Top Scroll Progress Bar
  const progressBar = document.getElementById("scrollProgress");
  if (progressBar) {
    window.addEventListener("scroll", () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      progressBar.style.width = `${pct}%`;
    });
  }

  // 2. Mobile Navigation Toggle
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 3. Smooth Page Transitions
  const transitionEl = document.querySelector(".page-transition");
  document.querySelectorAll("a[href]").forEach(link => {
    const href = link.getAttribute("href");
    if (
      href &&
      !href.startsWith("#") &&
      !href.startsWith("http") &&
      !href.startsWith("mailto:") &&
      !href.startsWith("tel:") &&
      !link.hasAttribute("download") &&
      !link.hasAttribute("data-cert-download")
    ) {
      link.addEventListener("click", e => {
        e.preventDefault();
        if (transitionEl) {
          transitionEl.classList.add("active");
          setTimeout(() => {
            window.location.href = href;
          }, 320);
        } else {
          window.location.href = href;
        }
      });
    }
  });

  // 4. 3D Mouse Tilt Effect on Hero Portrait
  const portraitCard = document.getElementById("heroPortrait");
  if (portraitCard) {
    portraitCard.addEventListener("mousemove", e => {
      const rect = portraitCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      portraitCard.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 22}deg) scale(1.03)`;
    });
    portraitCard.addEventListener("mouseleave", () => {
      portraitCard.style.transform = "";
    });
  }

  // 5. Spotlight Hover Glow on Cards
  const attachSpotlights = () => {
    document.querySelectorAll(".spotlight-card").forEach(card => {
      card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });
  };
  attachSpotlights();

  // 6. Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  const observeReveals = () => {
    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
  };
  observeReveals();

  // 7. Animated Stat Counters (index.html)
  document.querySelectorAll(".stat-number").forEach(el => {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const target = +el.getAttribute("data-target");
          const suffix = el.getAttribute("data-suffix") || "";
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 35));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = target + suffix;
              clearInterval(timer);
            } else {
              el.textContent = current + suffix;
            }
          }, 35);
          obs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counterObserver.observe(el);
  });

  // 8. Home Page: 7+ Countries Strip (index.html)
  const homeCountriesStrip = document.getElementById("homeCountriesStrip");
  if (homeCountriesStrip && typeof SITE_DATA !== "undefined") {
    homeCountriesStrip.innerHTML = SITE_DATA.visasAndTravel
      .map(
        c => `
      <a href="travel.html" class="country-mini-card reveal">
        <span class="country-flag-lg">${c.flag}</span>
        <strong style="display:block; font-family:'Outfit',sans-serif; font-size:1.05rem;">${c.country}</strong>
        <span style="display:block; color:var(--accent-primary); font-size:0.78rem; margin-top:0.25rem; font-weight:600;">
          ${c.code} • ${c.visaType.split("/")[0].trim()}
        </span>
      </a>
    `
      )
      .join("");
    observeReveals();
  }

  // 9. Home Page: Featured Certificates Strip (index.html)
  const homeCertStrip = document.getElementById("homeCertStrip");
  if (homeCertStrip && typeof SITE_DATA !== "undefined") {
    const featuredIds = ["cert-tech-1", "cert-med-1", "cert-med-2"];
    const featured = SITE_DATA.certificates.filter(c => featuredIds.includes(c.id));
    homeCertStrip.innerHTML = featured
      .map(cert => {
        const isPending = Boolean(cert.pendingRelease);
        const stampLabel = cert.stampText || "TO BE PUBLISHED AS SOON AS POSSIBLE";
        return `
      <div class="spotlight-card reveal ${isPending ? "cert-pending-card" : ""}">
        ${isPending ? `<div class="cert-exam-stamp">${stampLabel}</div>` : ""}
        <div>
          <span class="timeline-year">${cert.category} • ${cert.date}</span>
          <h3 style="margin-top:0.4rem;">${cert.title}</h3>
          <p style="color:var(--accent-primary); font-size:0.86rem; margin:0.35rem 0 0.75rem;">${cert.issuer}</p>
          <p>${cert.description}</p>
        </div>
        <div class="cert-actions">
          ${
            isPending
              ? `<button type="button" class="btn btn-primary btn-sm btn-disabled" disabled aria-disabled="true">Publishing Soon</button>`
              : `<a href="${cert.fileUrl}" data-cert-download download class="btn btn-primary btn-sm">⬇ Download</a>`
          }
          <a href="certifications.html" class="btn btn-outline btn-sm">All Certificates →</a>
        </div>
      </div>
    `;
      })
      .join("");
    attachSpotlights();
    observeReveals();
  }

  // 10. Journey Page: Full School & University Timeline (journey.html)
  const timelineContainer = document.getElementById("timelineContainer");
  if (timelineContainer && typeof SITE_DATA !== "undefined") {
    timelineContainer.innerHTML = SITE_DATA.journey
      .map(
        item => `
      <div class="timeline-item reveal">
        <div class="timeline-dot"></div>
        <div class="timeline-box">
          <span class="timeline-year">${item.year} • ${item.location}</span>
          <h3>${item.title}</h3>
          <p style="color: var(--text-muted); margin-top: 0.6rem; line-height: 1.65;">${item.description}</p>
        </div>
      </div>
    `
      )
      .join("");
    observeReveals();
  }

  // 11. Travel Page: 3D Flip Passport & Visa Cards (travel.html)
  const passportContainer = document.getElementById("passportContainer");
  if (passportContainer && typeof SITE_DATA !== "undefined") {
    passportContainer.innerHTML = SITE_DATA.visasAndTravel
      .map(
        v => `
      <div class="passport-card reveal" onclick="this.classList.toggle('flipped')">
        <div class="passport-inner">
          <div class="passport-front">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:2.6rem;">${v.flag}</span>
              <span class="visa-stamp">APPROVED • ${v.code}</span>
            </div>
            <div>
              <h3 style="font-size:1.6rem; margin-bottom:0.3rem;">${v.country}</h3>
              <p style="color:var(--accent-primary); font-weight:600; font-size:0.9rem;">${v.visaType}</p>
              <p style="color:var(--text-muted); font-size:0.85rem; margin-top:0.5rem;">Hover or tap to inspect entry log ↻</p>
            </div>
          </div>
          <div class="passport-back">
            <div>
              <span class="timeline-year">${v.year}</span>
              <h3 style="margin-bottom:0.5rem;">${v.cities}</h3>
              <p style="color:var(--text-muted); font-size:0.95rem; line-height:1.6;">${v.highlights}</p>
            </div>
            <span style="font-size:0.8rem; color:var(--accent-secondary); font-weight:600;">VERIFIED TRAVEL RECORD</span>
          </div>
        </div>
      </div>
    `
      )
      .join("");
    observeReveals();
  }

  // 12. Certifications Page: Filterable Vault & Inspection Modal (certifications.html)
  const certGrid = document.getElementById("certGrid");
  const modal = document.getElementById("certModal");

  window.openCertModal = id => {
    const cert = SITE_DATA.certificates.find(c => c.id === id);
    if (!cert || !modal) return;
    const isPending = Boolean(cert.pendingRelease);

    document.getElementById("modalTitle").textContent = cert.title;
    document.getElementById("modalIssuer").textContent = `${cert.issuer} • Issued ${cert.date} • ${cert.credentialId}`;
    document.getElementById("modalDesc").textContent = cert.description;

    const previewImg = document.getElementById("modalPreview");
    if (previewImg) {
      const isImage = !isPending && /\.(jpe?g|png|webp)$/i.test(cert.fileUrl);
      if (isImage) {
        previewImg.src = cert.fileUrl;
        previewImg.alt = cert.title;
        previewImg.style.display = "block";
      } else {
        previewImg.removeAttribute("src");
        previewImg.style.display = "none";
      }
    }

    const downloadBtn = document.getElementById("modalDownload");
    if (downloadBtn) {
      if (isPending) {
        downloadBtn.removeAttribute("href");
        downloadBtn.removeAttribute("download");
        downloadBtn.removeAttribute("data-cert-download");
        downloadBtn.classList.add("btn-disabled");
        downloadBtn.setAttribute("aria-disabled", "true");
        downloadBtn.textContent = "To Be Published As Soon As Possible";
      } else {
        downloadBtn.setAttribute("href", cert.fileUrl);
        downloadBtn.setAttribute("download", "");
        downloadBtn.setAttribute("data-cert-download", "");
        downloadBtn.classList.remove("btn-disabled");
        downloadBtn.removeAttribute("aria-disabled");
        downloadBtn.textContent = "⬇ Download Certificate";
      }
    }

    modal.classList.add("open");
  };

  window.closeCertModal = () => {
    if (modal) modal.classList.remove("open");
  };

  const renderCerts = (filter = "All") => {
    if (!certGrid || typeof SITE_DATA === "undefined") return;
    const filtered =
      filter === "All"
        ? SITE_DATA.certificates
        : SITE_DATA.certificates.filter(c => c.category === filter);

    certGrid.innerHTML = filtered
      .map(c => {
        const isPending = Boolean(c.pendingRelease);
        const stampLabel = c.stampText || "TO BE PUBLISHED AS SOON AS POSSIBLE";
        return `
      <div class="spotlight-card reveal ${isPending ? "cert-pending-card" : ""}">
        ${isPending ? `<div class="cert-exam-stamp">${stampLabel}</div>` : ""}
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
            <span class="timeline-year" style="margin:0;">${c.category}</span>
            <span style="font-size:0.8rem; color:var(--text-muted);">${c.credentialId}</span>
          </div>
          <h3>${c.title}</h3>
          <p style="color:var(--accent-primary); font-size:0.88rem; margin:0.4rem 0 0.8rem;">${c.issuer} (${c.date})</p>
          <p>${c.description}</p>
        </div>
        <div class="cert-actions">
          <button type="button" class="btn btn-outline btn-sm" onclick="openCertModal('${c.id}')">👁️ Inspect</button>
          ${
            isPending
              ? `<button type="button" class="btn btn-primary btn-sm btn-disabled" disabled aria-disabled="true">Publishing Soon</button>`
              : `<a href="${c.fileUrl}" data-cert-download download class="btn btn-primary btn-sm">⬇ Download</a>`
          }
        </div>
      </div>
    `;
      })
      .join("");
    attachSpotlights();
    observeReveals();
  };

  if (certGrid) {
    renderCerts();
    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderCerts(btn.getAttribute("data-filter"));
      });
    });
  }

  // 13. Reliable Image/File Download Helper (avoids saving HTML 404 pages as .htm)
  async function downloadCertificateFile(url, fallbackName = "certificate.jpg") {
    try {
      const response = await fetch(url);
      const contentType = (response.headers.get("content-type") || "").toLowerCase();
      const blob = await response.blob();
      const mimeType = (blob.type || contentType || "").toLowerCase();

      if (!response.ok || mimeType.includes("text/html")) {
        window.open(url, "_blank", "noopener");
        return;
      }

      const extension = mimeType.includes("png")
        ? ".png"
        : mimeType.includes("webp")
          ? ".webp"
          : mimeType.includes("pdf")
            ? ".pdf"
            : ".jpg";

      const rawName = decodeURIComponent(url.split("/").pop() || fallbackName);
      const cleanName = /\.(jpe?g|png|webp|pdf)$/i.test(rawName)
        ? rawName
        : `${rawName}${extension}`;

      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = cleanName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
    } catch (err) {
      window.open(url, "_blank", "noopener");
    }
  }

  document.addEventListener("click", e => {
    const dlLink = e.target.closest("a[data-cert-download]");
    if (!dlLink) return;
    if (dlLink.classList.contains("btn-disabled") || dlLink.getAttribute("aria-disabled") === "true") {
      e.preventDefault();
      return;
    }
    const href = dlLink.getAttribute("href");
    if (!href) return;
    e.preventDefault();
    downloadCertificateFile(href);
  });

  // 14. Collaboration Form Handler (contact.html)
  const collabForm = document.getElementById("collabForm");
  if (collabForm) {
    collabForm.addEventListener("submit", e => {
      e.preventDefault();
      const status = document.getElementById("formStatus");
      if (status) {
        status.style.display = "block";
        status.textContent = "✓ Proposal submitted! Aesh will get back to you shortly.";
      }
      collabForm.reset();
    });
  }
});

// 15. One-Click Copy Utility (contact.html)
function copyText(text, btn) {
  navigator.clipboard.writeText(text);
  const original = btn.textContent;
  btn.textContent = "✓ Copied!";
  setTimeout(() => {
    btn.textContent = original;
  }, 2000);
}