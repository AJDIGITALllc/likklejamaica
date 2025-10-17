"use client";
import styles from "./ChatbotBubble.module.css";

export default function ChatbotBubble() {
  return (
    <button className={styles.fab} onClick={() => (window.location.href = "/chat")}>
      <img src="/assets/icons/Likkle__Jamaica_Icons_AI_Chat.png" alt="Chat with Natty" />
      <span>Ask Natty</span>
    </button>
  );
}
