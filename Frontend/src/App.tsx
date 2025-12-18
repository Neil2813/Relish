import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MenuProvider } from "@/contexts/MenuContext";
import { TouristAttractionProvider } from "@/contexts/TouristAttractionContext";
import { Layout } from "@/components/Layout/Layout";
import { Toaster } from "@/components/ui/sonner";
import { Home } from "@/pages/Home";
import { Menu } from "@/pages/Menu";
import { Drinks } from "@/pages/Drinks";
import { Lodge } from "@/pages/Lodge";
import About from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { Tourist } from "@/pages/Tourist";
import CustomCursor from "@/components/CustomCursor";
import SplashScreen from "@/components/SplashScreen";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500); // 2.5s splash
    return () => clearTimeout(timer);
  }, []);

  return (
    <MenuProvider>
      <TouristAttractionProvider>
        <Router>
          {showSplash ? (
            <SplashScreen
              onFinish={() => setShowSplash(false)}
            />
          ) : (
            <>
              <CustomCursor />
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/menu" element={<Menu />} />
                  <Route path="/drinks" element={<Drinks />} />
                  <Route path="/lodge" element={<Lodge />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/tourist" element={<Tourist />} />
                </Routes>
              </Layout>
              <Toaster />
            </>
          )}
        </Router>
      </TouristAttractionProvider>
    </MenuProvider>
  );
}

export default App;
