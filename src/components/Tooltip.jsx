import { useState } from "react";
import styles from "./Tooltip.module.css";

const Tooltip = ({ infoText, children }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className={styles.container}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {children}
      <div className={`${styles.tooltip} ${showTooltip ? styles.open : ""}`}>
        {infoText}
        <div className={styles.arrow} />
      </div>
    </div>
  );
};

export default Tooltip;
