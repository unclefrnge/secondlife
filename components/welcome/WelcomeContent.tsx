import Link from 'next/link';
import { PixelGlyph } from '@/components/desktop/PixelGlyph';
import { recordsEditions, recordsHref } from '@/lib/records-publication';
import { FolderIcon } from '@/components/desktop/FolderIcon';
import { featuredLinks, footerLinks, musicLinks } from '@/lib/home-links';
import styles from '@/app/home.module.css';

export function WelcomeContent() {
  const latestRecords = [...recordsEditions].sort((a, b) => b.year - a.year)[0];
  return (
    <>
      <div className={styles.content}>
        {featuredLinks.length > 0 && (
          <nav className={styles.featured} aria-label="Featured projects">
            <ul>
              {featuredLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href}>
                    {link.artwork && <img src={link.artwork} width="96" height="96" alt="" />}
                    <span className={styles.projectTitle}>
                      {link.caption && <small>{link.caption}</small>}
                      {link.label}
                    </span>
                    {link.sigil && <span className={styles.projectSigil} aria-hidden="true">{link.sigil}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <nav className={styles.featured} aria-label="Chamber Records">
          <Link href={recordsHref(latestRecords?.slug ?? 'archive')} className={styles.recordsFeature} scroll={false}>
            <span className={styles.recordsGlyph}><PixelGlyph name="records" size={34} /></span>
            <span className={styles.projectTitle}>
              <small>Chamber Records{latestRecords ? ' · ' + latestRecords.records + ' records' : ''}</small>
              {latestRecords?.title ?? 'Favourite albums'}
            </span>
            <span className={styles.projectSigil} aria-hidden="true">→</span>
          </Link>
        </nav>
        <nav id="listen" tabIndex={-1} className={styles.directory} aria-label="Listen to FRNGE">
          <ul>
            {musicLinks.map(link => (
              <li key={link.href}>
                <a href={link.href}>
                  <span className={styles.shortcutIcon}><img className={styles.platform} src={'/icons/platforms/' + link.icon + '.png'} width="24" height="24" alt="" /></span>
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className={styles.contact} href="/contact">
          <img className={styles.platform} src="/icons/platforms/mail.png" width="25" height="19" alt="" />
          <FolderIcon kind="contact" />
          Contact
        </a>
      </div>
      <footer className={styles.footer}>
        {footerLinks.map(link => (
          <a key={link.href} href={link.href} aria-label={link.label} title={link.label}>
            <img className={styles.platform} src={'/icons/platforms/' + link.icon + '.png'} width="25" height="19" alt="" />
            <span>{link.label}</span>
          </a>
        ))}
      </footer>
    </>
  );
}
