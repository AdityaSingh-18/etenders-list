import { Header } from "../components/layout/Header"
import { SideBar } from "../components/layout/SideBar"
import { HeroSection } from "../components/layout/HeroSection"
import { TendersSection } from "../components/layout/LatestTendersSection"
import { ClosingTodaySection } from "../components/layout/ClosingTodaySection"
import { WhyUsSection } from "../components/layout/WhyUsSection"
import { CTASection } from "../components/layout/CTASection"
import { FAQSection } from "../components/layout/FaQSection"
import { Footer } from "../components/layout/Footer"
import { WhatsApp } from "../components/layout/WhatsApp"
import { BlurEffect } from "../components/ui/BlurEffect"

export const Home = () => {
    
    return (
        <>
            <Header />
            <SideBar />
            <HeroSection />
            <TendersSection />
            <ClosingTodaySection />
            <WhyUsSection />
            <CTASection />
            <FAQSection />
            <Footer />
            <WhatsApp />
            <BlurEffect />
        </>
    )
}
