import "./globals.css";

export const metadata = {
  title: "Job Fair Nexus",
  description: "Explore careers and internship opportunities based on your interests.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
