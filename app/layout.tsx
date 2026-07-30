import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "localhost:3000";
  const protocol = headerList.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  const socialImage = new URL("/og-contrast.png", base).toString();

  return {
    metadataBase: base,
    title: "椎名真白｜Room 202 私藏馆",
    description: "关于椎名真白的 Room 202 私藏页面：角色档案、细节记录、互动机关与沉浸式画廊。",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      title: "椎名真白｜Room 202 私藏馆",
      description: "把不想忘记的瞬间，认真放在一起。",
      type: "website",
      images: [{ url: socialImage, width: 1676, height: 941, alt: "椎名真白 Room 202 私藏馆" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "椎名真白｜Room 202 私藏馆",
      description: "把不想忘记的瞬间，认真放在一起。",
      images: [socialImage],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
