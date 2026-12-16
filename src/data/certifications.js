import cyberexamSocFundamentals from "../assets/images/certificates/cyberexam-soc-fundamentals.jpg";
import cyberexamJuniorSoc from "../assets/images/certificates/cyberexam-junior-soc-analyst.jpg";
import ssbKariyer from "../assets/images/certificates/ssb-kariyer-yetkinlik.jpg";
import siberVatan2025 from "../assets/images/certificates/siber-vatan-2025.webp";
import ciscoEthicalHacker from "../assets/images/certificates/cisco-ethical-hacker.png";
import bilisimAcademy from "../assets/images/certificates/bilisim-academy.jpg";
import ciscoCyberOps from "../assets/images/certificates/cisco-cyberops-associate.png";
import ciscoCcnaItn from "../assets/images/certificates/cisco-ccna-itn.png";
import siberVatan2024 from "../assets/images/certificates/siber-vatan-2024.webp";

// date: "YYYY-MM" (formatted per language in the card), null when unknown
// kind: "certification" | "training" | "participation"
// badge: true for square Credly badges, shown smaller than certificate scans

const certifications = (t) => [
  {
    title: "SOC Fundamentals",
    issuer: "CyberExam",
    date: "2026-07",
    kind: "certification",
    credentialId: "CE-2026-352694",
    verify: "https://certs.cyberexam.io/verify/b352c69c-bb4c-4b2a-9c6c-9aec28b281b9",
    image: cyberexamSocFundamentals,
  },

  {
    title: "Junior SOC Analyst",
    issuer: "CyberExam",
    date: "2026-07",
    kind: "certification",
    credentialId: "a0d7048e-7db0-49a1-907b-f2777fc11d64",
    verify: "https://certs.cyberexam.io/verify/a0d7048e-7db0-49a1-907b-f2777fc11d64",
    image: cyberexamJuniorSoc,
  },

  {
    title: t("certificatesData.ssb.title"),
    issuer: t("certificatesData.ssb.issuer"),
    date: "2026-03",
    kind: "participation",
    credentialId: null,
    verify: null,
    image: ssbKariyer,
  },

  {
    title: t("certificatesData.siberVatan2025.title"),
    issuer: "Siber Vatan",
    date: "2025-06",
    kind: "training",
    credentialId: "25530245409264",
    verify: "https://drdogrulama.sanayi.gov.tr/tr/verify/25530245409264/",
    image: siberVatan2025,
  },

  {
    title: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    date: "2025-04",
    kind: "certification",
    credentialId: null,
    verify: "https://www.credly.com/badges/d4efbc19-4b96-4c26-94f7-abd23e64a127",
    image: ciscoEthicalHacker,
    badge: true,
  },

  {
    title: t("certificatesData.bilisim.title"),
    issuer: "Bilişim Academy",
    date: "2025-02",
    kind: "training",
    credentialId: "GVN-24340869",
    verify: null,
    image: bilisimAcademy,
  },

  {
    title: "CyberOps Associate",
    issuer: "Cisco Networking Academy",
    date: null,
    kind: "certification",
    credentialId: null,
    verify: "https://www.credly.com/badges/85a4b1a2-202d-4544-913c-b57dc6045270/public_url",
    image: ciscoCyberOps,
    badge: true,
  },

  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    date: null,
    kind: "certification",
    credentialId: null,
    verify: "https://www.credly.com/badges/2a709a6d-c68c-40a9-9128-062c1e6ab89e/public_url",
    image: ciscoCcnaItn,
    badge: true,
  },

  {
    title: t("certificatesData.siberVatan2024.title"),
    issuer: "Siber Vatan",
    date: "2024-12",
    kind: "training",
    credentialId: "43946523341148",
    verify: "https://drdogrulama.sanayi.gov.tr/tr/verify/43946523341148",
    image: siberVatan2024,
  },
];

export default certifications;
