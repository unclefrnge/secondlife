import { createElement } from 'react';
import { ChamberOSLogo } from '@/components/ChamberOSLogo';
import styles from './desktop-boot.module.css';

// Register before first paint. The element runs only when a desktop layout
// actually connects, including when a visitor arrives via client navigation.
const registerBoot = `
  customElements.define('chamber-boot', class extends HTMLElement {
    connectedCallback() {
      try {
        if (sessionStorage.getItem('chamber-boot-seen')) return;
        sessionStorage.setItem('chamber-boot-seen', '1');
      } catch { return; }
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.replay();
    }

    replay() {
      if (this.getAnimations().length) return;
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      // One timeline keeps the logo, bar and desktop transition in sync on replay.
      const fade = still
        ? this.animate([{ visibility: 'visible' }, { visibility: 'visible' }], 1900)
        : this.animate([
            { visibility: 'visible', opacity: 1, '--chamber-boot-logo-opacity': 0, '--chamber-boot-fill': '0%', easing: 'ease-in-out' },
            { '--chamber-boot-logo-opacity': 1, offset: 0.23 },
            { '--chamber-boot-fill': '58%', offset: 0.39 },
            { '--chamber-boot-fill': '58%', offset: 0.5, easing: 'ease-in' },
            { '--chamber-boot-fill': '91%', offset: 0.67, easing: 'ease-out' },
            { '--chamber-boot-fill': '100%', offset: 0.88 },
            { opacity: 1, offset: 0.90, easing: 'ease-in-out' },
            { visibility: 'visible', opacity: 0 }
          ], 4400);
      const dismiss = () => fade.cancel();
      const skipWithKey = event => {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        event.preventDefault();
        event.stopPropagation();
        dismiss();
      };
      this.addEventListener('click', dismiss);
      window.addEventListener('keydown', skipWithKey, true);
      const cleanup = () => {
        this.removeEventListener('click', dismiss);
        window.removeEventListener('keydown', skipWithKey, true);
      };
      fade.onfinish = cleanup;
      fade.oncancel = cleanup;
    }
  });
`;

export function DesktopBootRegistration() {
  return <script dangerouslySetInnerHTML={{ __html: registerBoot }} />;
}

export function DesktopBoot() {
  return createElement('chamber-boot', { className: styles.screen },
    <ChamberOSLogo variant="stacked" width={237} className={styles.logo} />,
    <div className={styles.track} role="progressbar" aria-label="Starting ChamberOS" />);
}
