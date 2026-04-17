
import Footer from "./components/Footer";
import Header from "./components/header/Header";
import MiddleHeader from "./components/header/MiddleHeader"
import Navbar from './components/header/Navbar';

import "./globals.css";
export const metadata = {
  title: "PH-PLAY STORE",
  description: "Modern App Landing Page",

  icons: {
    icon: "/logo.png", // favicon
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        
        {/* Navbar (future add korba) */}

    
        <main className="flex-1">
         <Header/>
         <MiddleHeader/>
         <Navbar/>
         
          {children}
          <Footer/>
        </main>

      </body>
    </html>
  );
}

