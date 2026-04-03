import { Inter } from "next/font/google";
import { Toaster } from 'react-hot-toast';
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "TaskMaster | Premium Task Management",
  description: "A secure, multi-user task management application.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased h-full bg-slate-50 dark:bg-slate-900`}>
      <body className="min-h-full flex flex-col font-sans transition-colors duration-300">
        <Toaster 
          position="top-center" 
          toastOptions={{
            style: {
              background: '#333',
              color: '#fff',
              borderRadius: '8px',
            }
          }}
        />
        {children}
      </body>
    </html>
  );
}
