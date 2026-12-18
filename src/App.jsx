
import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/common/Header";
import Background from "./components/common/Background";
import HomePage from "./pages/HomePage";

const App = () => {
  return (
    <div>
      <BrowserRouter>
      {/* one common background for the whole site */}
      <Background />

       <div className="relative z-10">
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
              {/* <Route path="/website" element={<WebsitePage />} /> */}
              {/* <Route path="/mobile-app" element={<MobileAppPage />} /> */}
              {/* <Route path="/seo" element={<SeoPage />} /> */}
              {/* <Route path="/about" element={<AboutPage />} /> */}
              {/* <Route path="/blog" element={<BlogPage />} /> */}
              {/* <Route path="/contact" element={<ContactPage />} /> */}
              {/* <Route path="/privacy-policy" element={<PrivacyPolicyPage />} /> */}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
    </div>
  )
}

export default App