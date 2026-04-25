import { GemProvider } from "./context/gemContext"
import { Home } from "./pages/Home"

export const App = () => {

    return (
        <GemProvider>
            <Home />
        </GemProvider>
    )
}
