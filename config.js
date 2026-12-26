(function (global) {
  "use strict";

  const SITE_CONFIG = {
    "rollNumber": "RU-26-00239",
    "githubUsername": "mishravaibhav154-cell",
    "studentName": "Vaibhav Mishra",
    "profileBio": "I am a passionate B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I am interested in programming, exploring emerging technologies, and solving real-world problems. I believe in continuous learning, teamwork, and personal growth, and aspire to become a skilled software engineer.",
    "qualifications": [
      "B.Tech in Computer Science and Engineering (AI/ML), Rungta International Skills University (Session 2026 - 2030)",
      "Class 12, St. Xaviers High School, Bharni, CBSE (2024)",
      "Class 10, St. Xaviers High School, Bharni, CBSE (2024)"

    ],
    "courseName": "B.Tech in Computer Science and Engineering (AI/ML)",
    "semester": "1st",
    "academicSession": "2026 - 2030",
    "universityName": "Rungta International Skills University",
    "city": "Bhilai, Chhattisgarh",
    "email": "vaibhav.mishra@rungta.org",
    "phone": "+91 7415 813 617",
    "studentPhotoPath": "../assesets/vaibhav.jpeg",
    "studentPhotoAlt": "Portrait of Vaibhav Mishra",
    "eventName": "College Technical and Sports Activities",
    "eventDescription": "Explore college technical events, coding competitions, cricket tournaments, sports competitions, cultural activities, and workshops that promote teamwork, leadership, and personal development.",
    "eventCategories": [
      "Technical Events",
      "Sports and Cricket",
      "Workshops and Seminars"
    ],
    "skills": [
      "Python Programming",
      "HTML & CSS",
      "Problem Solving",
      "Artificial Intelligence and Machine Learning"
    ],
    "githubUrl": "https://github.com/mishravaibhav154-cell",
    "linkedinUrl": null
  };

  function getConfigValue(path) {
    return path.split(".").reduce((acc, key) => (acc == null ? undefined : acc[key]), SITE_CONFIG);
  }

  function isBlank(val) {
    return val === undefined || val === null || String(val).trim() === "";
  }

  function applySiteConfig(doc) {
    const root = doc || (typeof document !== "undefined" ? document : null);
    if (!root) return;

    // Remove optional fields completely when null or empty.
    root.querySelectorAll("[data-cfg-field]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-field"));
      if (isBlank(val)) el.remove();
    });

    root.querySelectorAll("[data-cfg]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg"));
      if (!isBlank(val)) el.textContent = String(val);
    });

    root.querySelectorAll("[data-cfg-src]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-src"));
      if (!isBlank(val) && !/^TODO_CHANGE_/i.test(String(val))) {
        el.setAttribute("src", String(val));
      }
    });

    root.querySelectorAll("[data-cfg-alt]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-alt"));
      if (!isBlank(val)) el.setAttribute("alt", String(val));
    });

    root.querySelectorAll("[data-cfg-href]").forEach((el) => {
      const val = getConfigValue(el.getAttribute("data-cfg-href"));
      if (!isBlank(val) && /^https?:\/\//i.test(String(val))) {
        el.setAttribute("href", String(val));
      } else {
        el.removeAttribute("href");
      }
    });
  }

  global.SITE_CONFIG = SITE_CONFIG;
  global.applySiteConfig = applySiteConfig;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => applySiteConfig(document));
    } else {
      applySiteConfig(document);
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { SITE_CONFIG, getConfigValue, applySiteConfig };
  }
})(typeof window !== "undefined" ? window : globalThis);
