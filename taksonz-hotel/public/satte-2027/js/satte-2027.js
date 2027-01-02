/* ==========================================================================
   Hotel The Taksonz — SATTE 2027 Landing Page
   Vanilla JavaScript (zero external dependencies)
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Configuration (update here if contact or event details change)
     ------------------------------------------------------------------------ */
  const CONFIG = {
    // Official WhatsApp number (digits only, with country code).
    // Source: SATTE 2027 Fact Sheet — Stephen Rodrigues, General Manager.
    whatsappNumber: "919041133384",
    eventName: "SATTE 2027",
    eventVenue: "Yashobhoomi Convention Centre, New Delhi",
    brochureUrl: "/documents/taksonz-brochure.pdf",
    timezone: "Asia/Kolkata",
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function getTodayInIST() {
    try {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: CONFIG.timezone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date());
    } catch (_err) {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, "0");
      const d = String(now.getDate()).padStart(2, "0");
      return y + "-" + m + "-" + d;
    }
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return "";
    const parsed = new Date(isoDate + "T00:00:00Z");
    if (Number.isNaN(parsed.getTime())) return isoDate;
    try {
      return new Intl.DateTimeFormat("en-IN", {
        timeZone: "UTC",
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(parsed);
    } catch (_err) {
      return isoDate;
    }
  }

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    if (message) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  }

  /* ------------------------------------------------------------------------
     1. Header Scroll State
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = document.getElementById("siteHeader");
    if (!header) return;

    function updateHeader() {
      header.classList.toggle("is-scrolled", window.scrollY > 36);
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const closeBtn = document.getElementById("menuClose");
    const menu = document.getElementById("mobileMenu");
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";

      if (open && closeBtn) {
        closeBtn.focus();
      } else if (!open) {
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      const isOpen = menu.classList.contains("is-open");
      setOpen(!isOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        setOpen(false);
      });
    }

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Brochure Availability Check (no fake PDF served)
     ------------------------------------------------------------------------ */
  function initBrochureCheck() {
    const statusEl = document.getElementById("brochureStatus");
    const links = document.querySelectorAll("[data-brochure-link]");
    if (!links.length) return;

    function checkFile() {
      return fetch(CONFIG.brochureUrl, { method: "HEAD", cache: "no-store" })
        .then(function (res) {
          return res.ok;
        })
        .catch(function () {
          return false;
        });
    }

    links.forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (!statusEl) return;
        event.preventDefault();

        checkFile().then(function (exists) {
          if (exists) {
            statusEl.hidden = true;
            const temp = document.createElement("a");
            temp.href = CONFIG.brochureUrl;
            temp.download = "taksonz-brochure.pdf";
            temp.rel = "noopener";
            document.body.appendChild(temp);
            temp.click();
            document.body.removeChild(temp);
          } else {
            statusEl.hidden = false;
            statusEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. WhatsApp Meeting Scheduler Form
     ------------------------------------------------------------------------ */
  function initMeetingForm() {
    const form = document.getElementById("meetingForm");
    if (!form) return;

    const fullNameInput = document.getElementById("fullName");
    const companyInput = document.getElementById("companyName");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const dateInput = document.getElementById("meetingDate");
    const timeSelect = document.getElementById("meetingTime");
    const messageInput = document.getElementById("message");
    const feedbackEl = document.getElementById("formFeedback");

    const errors = {
      fullName: document.getElementById("fullNameError"),
      companyName: document.getElementById("companyNameError"),
      email: document.getElementById("emailError"),
      phone: document.getElementById("phoneError"),
      meetingDate: document.getElementById("meetingDateError"),
      meetingTime: document.getElementById("meetingTimeError"),
    };

    // Prevent selecting past dates (evaluated in IST)
    const todayIST = getTodayInIST();
    if (dateInput) {
      dateInput.min = todayIST;
      // Default to Jan 19, 2027 (SATTE 2027 Day 1) if still in the future
      if (todayIST <= "2027-01-19" && !dateInput.value) {
        dateInput.value = "2027-01-19";
      }
    }

    function showFeedback(type, contentNodes) {
      if (!feedbackEl) return;
      feedbackEl.className = "form-feedback form-feedback--" + type;
      feedbackEl.innerHTML = "";
      contentNodes.forEach(function (node) {
        feedbackEl.appendChild(node);
      });
      feedbackEl.hidden = false;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const fullName = fullNameInput ? fullNameInput.value.trim() : "";
      const companyName = companyInput ? companyInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const meetingDate = dateInput ? dateInput.value.trim() : "";
      const meetingTime = timeSelect ? timeSelect.value.trim() : "";
      const message = messageInput ? messageInput.value.trim() : "";

      let firstInvalid = null;
      const currentToday = getTodayInIST();

      // Clear previous errors
      Object.keys(errors).forEach(function (key) {
        const field = document.getElementById(key);
        setFieldError(field, errors[key], "");
      });

      // Validate Full Name
      if (fullName.length < 2) {
        setFieldError(fullNameInput, errors.fullName, "Please enter your full name.");
        firstInvalid = firstInvalid || fullNameInput;
      }

      // Validate Company Name
      if (companyName.length < 2) {
        setFieldError(companyInput, errors.companyName, "Please enter your company or agency name.");
        firstInvalid = firstInvalid || companyInput;
      }

      // Validate Optional Email
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError(emailInput, errors.email, "Please enter a valid email address.");
        firstInvalid = firstInvalid || emailInput;
      }

      // Validate Optional Phone
      if (phone && !/^[+()\-\s\d]{7,20}$/.test(phone)) {
        setFieldError(phoneInput, errors.phone, "Please enter a valid phone number.");
        firstInvalid = firstInvalid || phoneInput;
      }

      // Validate Preferred Meeting Date
      if (!meetingDate) {
        setFieldError(dateInput, errors.meetingDate, "Please choose a preferred meeting date.");
        firstInvalid = firstInvalid || dateInput;
      } else if (meetingDate < currentToday) {
        setFieldError(dateInput, errors.meetingDate, "Meeting date cannot be in the past.");
        firstInvalid = firstInvalid || dateInput;
      }

      // Validate Preferred Meeting Time
      if (!meetingTime) {
        setFieldError(timeSelect, errors.meetingTime, "Please choose a preferred meeting time.");
        firstInvalid = firstInvalid || timeSelect;
      }

      if (firstInvalid) {
        showFeedback("error", [
          document.createTextNode("Please review the highlighted fields before sending your WhatsApp request."),
        ]);
        firstInvalid.focus();
        return;
      }

      // Build professional WhatsApp meeting request message
      const lines = [
        "Hello Hotel The Taksonz Team,",
        "",
        "I would like to request a meeting during " + CONFIG.eventName + " (" + CONFIG.eventVenue + ").",
        "",
        "Name: " + fullName,
        "Company: " + companyName,
      ];

      if (email) lines.push("Email: " + email);
      if (phone) lines.push("Phone: " + phone);
      lines.push("Preferred Date: " + formatDisplayDate(meetingDate) + " (" + meetingDate + ")");
      lines.push("Preferred Time: " + meetingTime);
      if (message) {
        lines.push("Message: " + message);
      }
      lines.push("");
      lines.push("Please confirm availability for this slot. Thank you!");

      const whatsappUrl =
        "https://wa.me/" +
        CONFIG.whatsappNumber +
        "?text=" +
        encodeURIComponent(lines.join("\n"));

      const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      const linkEl = document.createElement("a");
      linkEl.href = whatsappUrl;
      linkEl.target = "_blank";
      linkEl.rel = "noopener noreferrer";
      linkEl.textContent = "Open WhatsApp meeting request";

      showFeedback("success", [
        document.createTextNode(
          opened
            ? "Your meeting request is ready in WhatsApp. Please tap Send in WhatsApp — our team will reply to confirm availability. "
            : "Popup was blocked by your browser. "
        ),
        linkEl,
        document.createTextNode("."),
      ]);
    });
  }

  /* ------------------------------------------------------------------------
     5. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     6. Footer Year
     ------------------------------------------------------------------------ */
  function initYear() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      const year = new Date().getFullYear();
      yearEl.textContent = String(Math.max(2027, year));
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  initHeader();
  initMobileMenu();
  initBrochureCheck();
  initMeetingForm();
  initReveal();
  initYear();
})();
