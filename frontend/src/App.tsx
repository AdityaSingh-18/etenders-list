import { BrowserRouter, Route, Routes } from "react-router-dom"
import { TenderProvider } from "./context/tenderContext"
import { Home } from "./pages/Home"
import { TenderDetails } from "./components/cards/details/TenderDetails"

export const App = () => {

    return (
        <TenderProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/rajasthan-tenders/:id" element={<TenderDetails />} />
                </Routes>
            </BrowserRouter>
        </TenderProvider>
    )
}
