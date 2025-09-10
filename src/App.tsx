import { BrowserRouter } from 'react-router-dom'
import './App.css'
import RouterEntry from './routes/router-entry'
import { LicenseProvider } from './lib/context/license-context'
import { UserProvider } from './lib/context/user-context'
import { ThemeProvider } from './components/theme-provider'

function App() {
  return (
    <ThemeProvider>
      <LicenseProvider>
        <UserProvider>
          <BrowserRouter>
            <RouterEntry />
          </BrowserRouter>
        </UserProvider>
      </LicenseProvider>
    </ThemeProvider>
  )
}

export default App
