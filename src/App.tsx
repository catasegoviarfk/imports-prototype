import { BrowserRouter, Route, Routes } from 'react-router-dom'
import OperationsDashboard from './pages/OperationsDashboard'
import ImportPage from './pages/ImportPage'
import OperationRequestPage from './pages/OperationRequestPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OperationsDashboard />} />
        <Route path="/import/:id" element={<ImportPage />} />
        <Route path="/operation-request" element={<OperationRequestPage />} />
      </Routes>
    </BrowserRouter>
  )
}
