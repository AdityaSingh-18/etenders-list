import { TenderProvider } from "./context/tenderContext"
import { Home } from "./pages/Home"

export const App = () => {

    return (
        <TenderProvider>
            <Home />
        </TenderProvider>
    )
}
