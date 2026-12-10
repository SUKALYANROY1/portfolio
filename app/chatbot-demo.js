"use client";

import { useState } from "react";
import styles from "./detail.module.css";

const examples = [
  {
    heading: "Changes",
    question: "When can I change my booking?",
    passage: "Travelers can request one date change up to 48 hours before departure.",
    answer: "You can request one date change up to 48 hours before departure.",
  },
  {
    heading: "Refunds",
    question: "When will my refund arrive?",
    passage: "Approved refunds are returned to the original payment method within seven business days.",
    answer: "An approved refund is returned to the original payment method within seven business days.",
  },
];

export default function ChatbotDemo() {
  const [selected, setSelected] = useState(0);
  const example = examples[selected];

  return (
    <section className={styles.example} aria-labelledby="retrieval-demo">
      <h2 id="retrieval-demo">Try a retrieval walkthrough</h2>
      <p>Choose a question to see how a passage from this fictional travel policy informs a sample answer.</p>
      <div className={styles.demo}>
        <div>
          <h3>Sample document</h3>
          {examples.map((item) => (
            <div key={item.heading} className={styles.passage} data-selected={example === item}>
              <strong>{item.heading}</strong>
              <p>{item.passage}</p>
            </div>
          ))}
        </div>
        <div>
          <h3>Ask a question</h3>
          <div className={styles.questions} role="group" aria-label="Sample questions">
            {examples.map((item, index) => (
              <button key={item.heading} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.question}</button>
            ))}
          </div>
          <div className={styles.answer} aria-live="polite" aria-atomic="true">
            <strong>Sample answer</strong><p>{example.answer}</p>
            <small>Source: Travel policy, {example.heading}</small>
          </div>
        </div>
      </div>
    </section>
  );
}
