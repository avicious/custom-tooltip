import { useId, useState } from "react";
import styles from "./Tooltip.module.css";

const Tooltip = ({ infoText, children }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const tooltipId = useId();

  return (
    <div
      className={styles.container}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onFocus={() => setShowTooltip(true)}
      onBlur={() => setShowTooltip(false)}
      aria-describedby={showTooltip ? tooltipId : undefined}
    >
      {children}
      <div
        id={tooltipId}
        role="tooltip"
        aria-hidden={!showTooltip}
        className={`${styles.tooltip} ${showTooltip ? styles.open : ""}`}
      >
        {infoText}
        <div className={styles.arrow} />
      </div>
    </div>
  );
};

export default Tooltip;
