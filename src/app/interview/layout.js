// Private area: never index (same as the dashboard).
export const metadata = {
  title: 'AI Mock Interview',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function InterviewLayout({ children }) {
  return children;
}