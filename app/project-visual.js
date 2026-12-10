import {
  ArrowRight, AudioLines, Database, Bell, Boxes, CalendarCheck, Container, FileSearch, FileText, GitBranch, Headset, Hotel,
  Landmark, Languages, Layers3, MessageSquare, Mic, MonitorSmartphone, Network, RadioTower, Server, ShieldCheck,
  UserRoundPlus, Vote, Volume2,
} from "lucide-react";
import styles from "./project-visual.module.css";

const diagrams = {
  "travel-crm": [styles.crm, [[UserRoundPlus, "Assignment"], [MessageSquare, "Follow-up"], [FileText, "Quotation"], [CalendarCheck, "Booking"]]],
  "document-chatbot": [styles.rag, [[FileText, "Document"], [Layers3, "Embeddings"], [FileSearch, "Retrieval"], [MessageSquare, "Answer"]]],
  "travel-microservices": [styles.services, [[Network, "API gateway"], [Boxes, "Services"], [RadioTower, "Kafka"], [Bell, "Notify"]]],
  "ai-travel-tools": [styles.ai, [[Mic, "Speech"], [AudioLines, "Transcript"], [Languages, "Translate"], [Volume2, "Audio"]]],
  "containerized-deployment": [styles.deploy, [[GitBranch, "Code"], [Container, "Docker"], [Server, "AWS EC2"], [ShieldCheck, "Nginx + SSL"]]],
  "loan-management": [styles.apps, [[ShieldCheck, "Sign in"], [Landmark, "Loans"], [Database, "Records"]]],
  "customer-support": [styles.services, [[ShieldCheck, "Sign in"], [Headset, "Support"], [Database, "Records"]]],
  "hotel-management": [styles.deploy, [[ShieldCheck, "Sign in"], [Hotel, "Hotel"], [Database, "Records"]]],
  "digital-voting-system": [styles.voting, [[MonitorSmartphone, "Web / Android"], [ShieldCheck, "Sign in"], [Vote, "Cast vote"]]],
};

export default function ProjectVisual({ slug }) {
  const [theme, steps] = diagrams[slug] ?? diagrams["travel-crm"];

  return (
    <div className={`${styles.visual} ${theme}`} aria-hidden="true">
      <div className={styles.diagram} style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
        {steps.map(([Icon, label], index) => (
          <div className={styles.step} key={label}>
            <div className={styles.tile}><Icon size={24} strokeWidth={1.7} /></div>
            <span>{label}</span>
            {index < steps.length - 1 && <ArrowRight className={styles.arrow} size={14} />}
          </div>
        ))}
      </div>
    </div>
  );
}
