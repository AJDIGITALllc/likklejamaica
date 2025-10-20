"use client";
import styles from "./PartnerLogoMarquee.module.css";

const logos = [
  "/assets/partners/Likkle_Jamaica_Partner_Logos_GoldenKrust.png",
  "/assets/partners/Likkle_Jamaica_Partner_Logos_BlueMountianCoffe.png",
  "/assets/partners/Likkle_Jamaica_Partner_Logos_Walkerswood.png",
  "/assets/partners/Likkle_Jamaica_Partner_Logos_InnerCircles.png",
  "/assets/partners/Likkle_Jamaica_Partner_Logos_ReggaeMonth.png",
  "/assets/partners/Likkle_Jamaica_Partner_Logos_ABLMG.png",
];

export default function PartnerLogoMarquee() {
  const row = [...logos, ...logos];
  
  return (
    <div className={styles.shell}>
      <div className={styles.track}>
        {row.map((src, idx) => (
          <img key={idx} src={src} alt="partner" className={styles.logo} />
        ))}
      </div>
    </div>
  );
}
