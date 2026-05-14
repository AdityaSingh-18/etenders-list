import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Home } from "./pages/Home"
import { AboutUs } from "./pages/AboutUs"
import { ContactUs } from "./pages/ContactUs"
import { SignIn } from "./pages/SignIn"
import { SignUp } from "./pages/SignUp"
import { Tenders } from "./pages/Tenders"
import { ScrollToTop } from "./components/common/ScrollToTop"
import { TenderDetails } from "./components/tenders/TenderDetails"


export const App = () => {

    return (
        <BrowserRouter>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/tenders" element={<Tenders />} />
                <Route path="/tender-details/:tender_id" element={<TenderDetails />} />
            </Routes>
        </BrowserRouter>
    )
}
