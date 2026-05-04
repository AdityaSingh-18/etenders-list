import { useState } from "react"
import { Header } from "../components/layout/Header"
import { SideBar2 } from "../components/layout/SideBar2"
import { HeroSection } from "../components/layout/HeroSection"
import { TendersSection } from "../components/layout/TendersSection"
import { ClosingTodaySection } from "../components/layout/ClosingTodaySection"
import { WhyUsSection } from "../components/layout/WhyUsSection"
import { CTASection } from "../components/layout/CTASection"
import { FAQSection } from "../components/layout/FaQSection"
import { Footer } from "../components/layout/Footer"
import { WhatsApp } from "../components/layout/WhatsApp"
import { BlurEffect } from "../components/ui/BlurEffect"

export const Home = () => {
    
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <>
            <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <SideBar2 sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <HeroSection />
            <TendersSection />
            <ClosingTodaySection />
            <WhyUsSection />
            <CTASection />
            <FAQSection />
            <Footer />
            <WhatsApp />
            <BlurEffect sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}/>
        </>
    )
}
