import { Header } from "../components/common/Header"
import { SideBar } from "../components/common/SideBar"
import { HeroSection } from "../components/home/HeroSection"
import { TendersSection } from "../components/home/LatestTendersSection"
import { ClosingTodaySection } from "../components/home/ClosingTodaySection"
import { WhyUsSection } from "../components/home/WhyUsSection"
import { CTASection } from "../components/home/CTASection"
import { FAQSection } from "../components/home/FaQSection"
import { Footer } from "../components/common/Footer"
import { WhatsApp } from "../components/common/WhatsApp"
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
