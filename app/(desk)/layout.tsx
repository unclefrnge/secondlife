import type { ReactNode } from 'react';
import { PublicDesktop } from '@/app/work/PublicDesktop';
import { WelcomeContent } from '@/components/welcome/WelcomeContent';
import { DesktopBoot } from '@/components/welcome/DesktopBoot';

export default function PublicDeskLayout({ children }: { children: ReactNode }) {
  return <>
    <DesktopBoot />
    <PublicDesktop welcome={<WelcomeContent />} />
    {children}
  </>;
}
