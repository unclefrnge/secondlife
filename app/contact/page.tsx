import Link from 'next/link';
import { frnge, siteMetadata } from '@/lib/config';
import { headers } from 'next/headers';
import { contactSettings } from '@/lib/contact-settings';
import { ChamberOSLogo } from '@/components/ChamberOSLogo';
import shell from '../home.module.css';
import styles from './contact.module.css';
import InquiryFields from './InquiryFields';
import ContactForm from './ContactForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'contact · FRNGE' };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ submitted?: string }> }) {
  const { submitted } = await searchParams;
  const settings = contactSettings((await headers()).get('host'));
  return (
    <main className={shell.page}>
      <div className={shell.window}>
        <header className={shell.bar}>
          <h1 className={styles.title}>contact</h1>
          <ChamberOSLogo variant="horizontal" width={120} />
        </header>
        <section className={styles.body}>
          <Link prefetch={false} className={styles.back} href="/">← back to links</Link>
          {settings.mode === 'hosted' ? (
            submitted === '1' ? (
              <p role="status">Thanks for getting in touch.</p>
            ) : (
              <form className={styles.form} action={'https://formsubmit.co/' + frnge.email} method="post">
                <InquiryFields honeypot="_honey" />
                <input type="hidden" name="_subject" value="FRNGE website inquiry" />
                <input type="hidden" name="_next" value={siteMetadata.url + '/contact?submitted=1'} />
                <p className={styles.note}>FormSubmit checks for spam before forwarding your message.</p>
                <button type="submit">send inquiry</button>
              </form>
            )
          ) : settings.mode === 'offline' ? (
            <p>The inquiry form is temporarily unavailable. You can reach me at <a href={'mailto:' + frnge.email}>{frnge.email}</a>.</p>
          ) : (
            <ContactForm siteKey={settings.siteKey} preview={settings.mode === 'preview'} />
          )}
        </section>
      </div>
    </main>
  );
}
