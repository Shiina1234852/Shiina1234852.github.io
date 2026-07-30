import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "localhost:3000";
  const protocol = headerList.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  const socialImage = new URL("/og.png", base).toString();

  return {
    metadataBase: base,
    title: "椎名真白｜Room 202 粉丝收藏馆",
    description: "献给椎名真白的非商业粉丝收藏网站：角色档案、偏爱记录、互动机关与沉浸式画廊。",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      title: "椎名真白｜Room 202 粉丝收藏馆",
      description: "把喜欢认真收藏起来的地方。",
      type: "website",
      images: [{ url: socialImage, width: 1676, height: 941, alt: "椎名真白 Room 202 粉丝收藏馆" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "椎名真白｜Room 202 粉丝收藏馆",
      description: "把喜欢认真收藏起来的地方。",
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
