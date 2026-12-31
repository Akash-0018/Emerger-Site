export interface PrivacyBullet {
  label?: string;
  text: string;
  isEmail?: boolean;
}

export interface PrivacySection {
  num: string;
  title: string;
  intro?: string;
  bullets?: PrivacyBullet[];
}

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    num: "1.",
    title: "Introduction",
    intro:
      'This Privacy Policy describes how Emergere ("we," "us," or "our") collects, uses, and discloses your information. This policy is designed to comply with US state and federal privacy standards and aligns with our ISO 27001 and SOC 2 security frameworks.',
  },
  {
    num: "2.",
    title: "Information We Collect",
    intro:
      'When you interact with the forms on our website (such as "Contact Us," "Get a Quote," or "Sign Up"), we collect the following:',
    bullets: [
      {
        label: "Identifiers",
        text: "Name, professional email, phone number, and IP address.",
      },
      {
        label: "Professional Information",
        text: "Company name, job title, and industry.",
      },
      {
        label: "Internet Activity",
        text: "Metadata from your interaction with our website, including timestamps and form submission details.",
      },
      {
        label: "Communication Content",
        text: 'Any specific requirements or inquiries typed into our "Contact Us" or "Inquiry" forms.',
      },
    ],
  },
  {
    num: "3.",
    title: "Purpose of Processing (How We Use Your Data)",
    intro: "We process your information based on the following functional needs:",
    bullets: [
      {
        label: "Inquiry Fulfillment",
        text: "To respond to your requests for information or technical services.",
      },
      {
        label: "Platform Security",
        text: 'Using automated tools and backend logs to prevent unauthorized access or "denial of service" attacks on our application infrastructure.',
      },
      {
        label: "Operational Excellence",
        text: "To analyze website performance and improve the user experience of our cloud-integrated portals.",
      },
      {
        label: "Compliance",
        text: "To maintain audit trails required by US financial and security frameworks.",
      },
    ],
  },
  {
    num: "4.",
    title: "Data Storage and Infrastructure",
    intro:
      "As a global technology partner, we adhere to the highest international standards for data protection - data is processed and stored using a secure modern tech stack:",
    bullets: [
      {
        label: "Cloud Hosting",
        text: "All form data is stored within our Microsoft Azure environment, utilizing encryption at rest AES-256.",
      },
      {
        label: "Secure Transmission",
        text: "Data sent from your browser to our FastAPI backend is protected via TLS1.2 or higher.",
      },
      {
        label: "Access Control",
        text: "Access to your contact information is strictly limited to authorized personnel (Principle of Least Privilege) and is monitored through our centralized logging system.",
      },
      {
        label: "Security Frameworks",
        text: "Our data handling practices are audited against SOC 2 Type II and ISO 27001:2022 standards.",
      },
      {
        label: "Data Residency",
        text: "While our headquarters is in Dallas, Texas, we utilize Azure's regional data centres to ensure that, where possible, your data remains within your local jurisdiction.",
      },
    ],
  },
  {
    num: "5.",
    title: "Sharing with Third Parties",
    intro:
      "We only share your information with third parties in the following limited circumstances:",
    bullets: [
      {
        label: "Service Providers",
        text: "Sub-processors like Azure (hosting) or our CRM provider, who are contractually bound to protect your data under Data Processing Agreements (DPAs).",
      },
      {
        label: "Legal Requirements",
        text: "If required by US law enforcement or in response to a valid legal request.",
      },
    ],
  },
  {
    num: "6.",
    title: "National Data Rights (US-Wide)",
    intro:
      "Depending on your residency (e.g., California, Virginia, or Colorado), you may have the following rights:",
    bullets: [
      {
        label: "Right to Access",
        text: "You may request a copy of the personal data we hold about you.",
      },
      {
        label: "Right to Correction",
        text: "You may request that we update or fix inaccurate information.",
      },
      {
        label: "Right to Deletion",
        text: "You may request that we purge your contact information from our active databases.",
      },
      {
        label: "Non-Discrimination",
        text: "We will not deny services or change pricing because you have exercised your privacy rights.",
      },
    ],
  },
  {
    num: "7.",
    title: "Data Retention",
    intro:
      "We retain contact form data only as long as necessary to fulfill the purpose of the inquiry or to satisfy legal, accounting, or reporting requirements. Typically, inactive contact records are purged after 6 months.",
  },
  {
    num: "8.",
    title: "Cookies & Consent Preferences",
    intro:
      "We use minimal, hardened cookies (HttpOnly, Secure, SameSite=Lax) to keep the site reliable and remember your consent choice:",
    bullets: [
      {
        label: "Essential Cookies",
        text: "Used to store your cookie consent preference (`emergere_cookie_consent`) for up to 12 months. These cannot be switched off because they remember your choice.",
      },
      {
        label: "Optional Analytics Cookies",
        text: "Disabled by default and only enabled if you choose Accept all on the cookie banner.",
      },
    ],
  },
  {
    num: "9.",
    title: "Contact Us",
    intro:
      "If you have questions about this policy or wish to exercise your data rights, please contact our Privacy Team:",
    bullets: [
      {
        label: "Email",
        text: "Privacy@emergertech.com",
        isEmail: true,
      },
      {
        label: "Address",
        text: "8105 Rasor Blvd, Suite 60, Plano, Texas 75024",
      },
    ],
  },
];
