import { QuoteProvider } from "./context/context"
import Qoute from "./pages/Qoute"

const App = () => {
  return (
   <QuoteProvider>
    <Qoute/>
   </QuoteProvider>
  )
}

export default App