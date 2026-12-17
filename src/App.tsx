import { BrowserRouter as Router } from 'react-router-dom'
import AppRoutes from '@/routes'
import { PortfolioProvider } from '@/lib/portfolioData.tsx'

const App: React.FC = () => {
  return (
    <Router>
      <PortfolioProvider>
        <div className="min-h-screen bg-gradient-to-b from-dark-900 to-black">
          <AppRoutes />
        </div>
      </PortfolioProvider>
    </Router>
  )
}

export default App