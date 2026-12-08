/**
 * About page content.
 *
 * Source: `reference/about-us.docx` supplied by the client. Copy is kept close
 * to the source; the only edit is the "more then" typo, corrected to "more
 * than". No metrics, certifications or locations have been added.
 */

export type AboutStatement = {
  icon: string;
  title: string;
  body: string;
};

export const aboutStory: string[] = [
  "Hi-Tech SMT Systems brings over two decades of practical experience in the electronics manufacturing industry. Our foundation is built on extensive expertise gained through working for more than 20 years with Juki Corporation (SMT Division), a leading manufacturer of Surface Mount Technology equipment from Japan.",
  "Our deep understanding of the complete PCBA (Printed Circuit Board Assembly) manufacturing process enables us to provide customers with more than just equipment. We deliver comprehensive manufacturing solutions that improve productivity, quality, efficiency, and long-term business growth.",
  "As a valued project coordination partner associated with JUKI Corporation, Japan, we actively support customers by facilitating project discussions, technical coordination, and the promotion of advanced SMT manufacturing technologies. This global exposure, combined with our local industry experience, allows us to understand the evolving needs of electronics manufacturers and provide the most suitable solutions.",
];

export const aboutStatements: AboutStatement[] = [
  {
    icon: "flag",
    title: "Our Mission",
    body: "To empower electronics manufacturers with world-class SMT and PCBA solutions, enabling higher productivity, superior quality, and sustainable business growth.",
  },
  {
    icon: "visibility",
    title: "Our Vision",
    body: "To be recognized as a trusted and preferred partner in the electronics manufacturing industry by delivering innovative technologies, professional expertise, and exceptional customer value.",
  },
  {
    icon: "handshake",
    title: "Our Approach",
    body: "We understand that every manufacturing facility has unique requirements. Therefore, we work closely with our customers to recommend the most effective equipment and production solutions that deliver maximum return on investment.",
  },
];
