import { notFound } from "next/navigation";
import "../globals.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return {
    title: locale === "en" ? "Kelza: thirst for God" : "Kelza : avoir soif de Dieu",
  };
}

export default async function Layout({ children, params }) {
  const { locale } = await params;
  if (locale !== "fr" && locale !== "en") notFound();
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
