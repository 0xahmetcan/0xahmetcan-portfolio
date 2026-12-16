const experience = (t) => [
  {
    year: `2026 — ${t("experience.present")}`,
    company: "SOITRON Cyber Security",
    position: t("experienceData.soitronAnalyst.position"),
    description: t("experienceData.soitronAnalyst.description"),

    technologies: [
      "IBM QRadar",
      "Splunk ES",
      "Microsoft Sentinel",
      "Elastic SIEM",
      "Microsoft Defender XDR",
      "Trend Micro Vision One",
      "Palo Alto",
      "FortiGate",
      "F5 ASM",
      "MISP",
      "KQL / SPL",
      "MITRE ATT&CK"
    ]
  },

  {
    year: "2025 — 2026",
    company: "SOITRON Cyber Security",
    position: t("experienceData.soitron.position"),
    description: t("experienceData.soitron.description"),

    technologies: [
      "IBM QRadar",
      "Splunk",
      "FortiSIEM",
      "SOAR",
      "Threat Hunting",
      "Incident Response"
    ]
  },

  {
    year: "2024",
    company: "Hızlı İmzala",
    position: t("experienceData.hizliimzala.position"),

    description: t("experienceData.hizliimzala.description"),

    technologies: [
      "ASP.NET",
      "C#",
      "REST API",
      "Authentication",
      "SQL Server"
    ]
  },

  {
    year: "2024",
    company: "Hızlı Akademi",
    position: t("experienceData.hizliakademi.position"),

    description: t("experienceData.hizliakademi.description"),

    technologies: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Responsive Design"
    ]
  }
];

export default experience;