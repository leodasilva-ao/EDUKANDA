import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { BackToTop } from "@/components/BackToTop";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EDUKANDA - Plataforma Nacional de Educação Personalizada com IA",
  description: "Para cada aluno, um caminho. A primeira plataforma angolana que usa IA adaptativa para criar um caminho único de aprendizagem para cada estudante.",
    generator: '@leodasilva.ao'
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
