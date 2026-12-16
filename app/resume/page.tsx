import type { Metadata } from "next";
import Link from "next/link";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Gabriel Jabour — Résumé",
  description:
    "Service desk analyst in Florianópolis. Automation, privacy-incident OCR, and corporate IT work. Portuguese and English.",
};

const work = [
  {
    title: "OCR privacy incidents",
    when: "2026 · Homologation",
    text: "OCR agent for privacy-incident documents. A step is authorized only after a small test round is checked. It is not in production.",
  },
  {
    title: "400+ corporate lines",
    when: "2024",
    text: "SIM cards, portability, carrier negotiation and logistics for remote employees across states.",
  },
  {
    title: "Data loss prevention",
    when: "2023",
    text: "Closed Proofpoint DLP agent gaps and defined quarantine for offboarded devices.",
  },
  {
    title: "ColPal / Okta Workflows",
    when: "2026",
    text: "Identity flows connecting local operations to the Colgate-Palmolive environment.",
  },
  {
    title: "Avatar / Senior Sistemas",
    when: "2023",
    text: "Standby technical support during a new system rollout.",
  },
] as const;

export default function ResumePage() {
  return (
    <main className={styles.page}>
      <p className={styles.back}>
        <Link href="/">← Gabriel Jabour</Link>
      </p>
      <header className={styles.header}>
        <h1>Gabriel Jabour</h1>
        <p>Service desk and automation · Florianópolis, Brazil · Portuguese and English</p>
        <p>
          <a href="mailto:contato@jabica.com.br">contato@jabica.com.br</a>
          {" · "}
          <a href="https://www.linkedin.com/in/gabriel-jabour-286000245/">LinkedIn</a>
          {" · "}
          <a href="https://github.com/Jabica">GitHub</a>
          {" · "}
          <a href="http://wa.me/5548996437375">WhatsApp</a>
        </p>
      </header>

      <section>
        <h2>Now</h2>
        <p>
          Service Desk Analyst at Henry Schein Brazil / Dental Speed Graph. Support, infrastructure, corporate projects and automation grounded in daily operations.
        </p>
        <p>Decide, document, test a small round, then widen.</p>
      </section>

      <section>
        <h2>Selected work</h2>
        <ul>
          {work.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.when}</span>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Path</h2>
        <ul>
          <li>
            <strong>Young apprentice</strong>
            <span>2021–2022</span>
            <p>First corporate IT experience, in the same company.</p>
          </li>
          <li>
            <strong>IT assistant and technical support</strong>
            <span>2022–2023</span>
            <p>Employee support, ticket resolution, software deployment and urgent demands.</p>
          </li>
        </ul>
      </section>

      <section>
        <h2>Education</h2>
        <p>Computer Science — UNISUL. Expected completion December 2026.</p>
      </section>

      <p className={styles.printNote}>Use the browser print dialog to save this page as a PDF.</p>
    </main>
  );
}
