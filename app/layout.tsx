import type { Metadata } from "next";
import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://usatye-hvostatye.layero.app'), // <--- Добавили для корректных превью
  title: "Усатые-хвостатые | Взять собаку из приюта «Печатники» в Москве",
  description: "Помогите собакам из приюта в Москве найти новый дом. Собаки в добрые руки: привиты, стерилизованы, здоровы. Посмотрите анкеты и заберите друга!",
  keywords: ["взять собаку из приюта", "собаки в добрые руки", "собаки в дар", "пристройство собак Москва", "отдам собаку в хорошие руки"],
  openGraph: {
    title: "Усатые-хвостатые | Приют «Печатники»",
    description: "Собаки, которые ищут дом. Ждут вас!",
    url: "https://usatye-hvostatye.layero.app",
    siteName: "Усатые-хвостатые",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
      },
    ],
    locale: "ru_RU",
    type: "website",
  },
  verification: {
    yandex: "4eed36ecb647b575",
    google: "Zg2oF9yslZ6Gp_AvdWkiQqwN6JANKSjUSxHr6QIor2w"
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}