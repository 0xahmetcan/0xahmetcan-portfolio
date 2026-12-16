const projects = (t) => [
  {
    title: t("projectsData.nemesiis.title"),
    description: t("projectsData.nemesiis.description"),
    technologies: [
      "Wazuh",
      "Sysmon",
      "IIS",
      "Windows 11",
      "Detection Engineering",
      "MITRE ATT&CK"
    ],
    github: "https://github.com/0xahmetcan/nemesiis-wazuh-detection-lab",
    writeup: "https://blog.0xahmetcan.com/nemesiis-wazuh-detection-lab/",
    demo: null,
    featured: true
  },

  {
    title: t("projectsData.cyberdefenders.title"),
    description: t("projectsData.cyberdefenders.description"),
    technologies: [
      "Sigma",
      "YARA",
      "Chainsaw",
      "Sysmon",
      "Malware Analysis",
      "MITRE ATT&CK"
    ],
    github: null,
    writeup: "https://blog.0xahmetcan.com/cyberdefenders-detection-engineering/",
    demo: null,
    featured: true
  },

  {
    title: t("projectsData.agenttesla.title"),
    description: t("projectsData.agenttesla.description"),
    technologies: [
      "Suricata",
      "Wireshark / TShark",
      "PCAP Analysis",
      "Network Forensics",
      "Detection Engineering",
      "MITRE ATT&CK"
    ],
    github: "https://github.com/0xahmetcan/agenttesla-network-forensics-suricata",
    writeup: "https://blog.0xahmetcan.com/agenttesla-style-malware-traffic-analysis-suricata-detection-engineering/",
    demo: null,
    featured: true
  },

  {
    title: t("projectsData.soc.title"),
    description: t("projectsData.soc.description"),
    technologies: [
      "Python",
      "QRadar",
      "Splunk"
    ],
    github: null,
    demo: null,
    featured: true
  },

  {
    title: t("projectsData.ad.title"),
    description: t("projectsData.ad.description"),
    technologies: [
      "Windows Server",
      "Active Directory",
      "BloodHound",
      "Impacket"
    ],
    github: null,
    writeup: "https://blog.0xahmetcan.com/building-a-professional-active-directory-home-lab-for-red-team-blue-team-training/",
    demo: null,
    featured: false
  },

  {
    title: t("projectsData.portfolio.title"),
    description: t("projectsData.portfolio.description"),
    technologies: [
      "React",
      "Tailwind CSS",
      "Vite"
    ],
    github: "https://github.com/0xahmetcan/0xahmetcan-portfolio",
    demo: "https://0xahmetcan.com",
    featured: false
  }
];

export default projects;
