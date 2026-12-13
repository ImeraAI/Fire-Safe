'use client';

import { useState } from 'react';
import { coEmergencyGuide, gasEmergencyGuide } from '@/content/gas-safety';
import { Icon } from './icon';
import styles from './gas-safety-page.module.css';

export function GasEmergency() {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside className={styles.emergency} aria-labelledby="gas-emergency-heading">
      <div className={`container ${styles.emergencyGrid}`}>
        <div className={styles.emergencyIntro}>
          <Icon name="phone" />
          <div>
            <h2 id="gas-emergency-heading">Smell gas or suspect carbon monoxide?</h2>
            <p>Get outside and call from there. For severe symptoms or fire, call <a href="tel:999">999</a>.</p>
          </div>
        </div>
        <div className={styles.emergencyActions}>
          <a className={styles.emergencyNumber} href="tel:0800111999">
            <span>24-hour gas emergency line</span>
            <strong>0800 111 999</strong>
          </a>
          <button type="button" className={styles.emergencyToggle} aria-expanded={expanded} aria-controls="gas-emergency-advice" onClick={() => setExpanded(current => !current)}>
            Full guidance
          </button>
        </div>
        <div id="gas-emergency-advice" className={styles.emergencyAdvice} hidden={!expanded}>
          <p><strong>Smell gas?</strong> Avoid flames and electrical switches. If safe, open doors and windows on your way out. Call from outside and wait for the all-clear before going back in. <a href={gasEmergencyGuide.href}>{gasEmergencyGuide.label}</a></p>
          <p><strong>Possible carbon monoxide exposure?</strong> Get outside and wait for advice before going back in. If you suspect a gas appliance is leaking CO, call the gas emergency line from outside. Call <a href="tel:111">NHS 111</a> for symptoms or <a href="tel:999">999</a> for severe symptoms, such as difficulty breathing, or if there is a fire. <a href={coEmergencyGuide.href}>{coEmergencyGuide.label}</a></p>
        </div>
      </div>
    </aside>
  );
}
