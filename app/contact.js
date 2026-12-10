"use client";

import { Send } from "lucide-react";
import { Reveal } from "./motion";
import { EarthCanvas, StarsCanvas } from "./three";
import { useReducedMotion } from "./three/hooks";
import { profile } from "./portfolio";
import styles from "./sections.module.css";

export default function Contact() {
  const reducedMotion = useReducedMotion();

  function send(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Portfolio enquiry from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className={styles.contactWrap}>
      <section className={`container ${styles.section} ${styles.contact}`} id="contact" aria-labelledby="contact-title">
        <Reveal direction="left" className={styles.contactCard}>
          <p className={styles.subText}>Get in touch</p>
          <h2 className={styles.headText} id="contact-title">Contact<span>.</span></h2>
          <form className={styles.form} onSubmit={send}>
            <label>Your name<input name="name" autoComplete="name" required placeholder="What's your name?" /></label>
            <label>Your email<input name="email" type="email" autoComplete="email" required placeholder="What's your email?" /></label>
            <label>Your message<textarea name="message" rows={6} required placeholder="What would you like to discuss?" /></label>
            <button className="button button-primary" type="submit">Send <Send size={16} aria-hidden="true" /></button>
            <p className={styles.formNote}>Opens your email app with the message filled in. Or email <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
          </form>
        </Reveal>
        <Reveal direction="right" className={styles.earth} aria-hidden="true">
          <EarthCanvas className={styles.fill} />
        </Reveal>
      </section>
      {!reducedMotion && <StarsCanvas className={styles.stars} />}
    </div>
  );
}
