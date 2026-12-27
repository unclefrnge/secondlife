import nextVitals from 'eslint-config-next/core-web-vitals';

export default [
  ...nextVitals,
  // These existing desktop components predate the React Compiler diagnostics.
  // Keep their migration visible while enforcing the full rules on other files.
  {
    files: ['app/chamber-text-quest/page.tsx', 'components/TerminalWindow.tsx',
      'components/calendar/ChamberCalendar.tsx', 'components/welcome/{PublicDesktopChrome,WirelessPane}.tsx',
      'lib/hooks/{use-chamber-world,use-window-size}.ts'],
    rules: { 'react-hooks/set-state-in-effect': 'warn' }
  },
  {
    files: ['app/work/PublicDesktop.tsx', 'components/welcome/PublicDesktopChrome.tsx', 'lib/hooks/use-chamber-world.ts'],
    rules: { 'react-hooks/refs': 'warn' }
  },
  {
    files: ['lib/hooks/use-window-size.ts'],
    rules: { 'react-hooks/preserve-manual-memoization': 'warn' }
  }
];
