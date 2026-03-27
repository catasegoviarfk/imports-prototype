import { Box } from '@mui/material'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import { C } from '../theme'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: C.bgPage }}>
      <Sidebar />
      {/* Main area — pushed right of sidebar */}
      <Box
        sx={{
          marginLeft: '56px',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          minWidth: 0,
        }}
      >
        <TopBar />
        <Box sx={{ flex: 1, overflow: 'auto' }}>
          {children}
        </Box>
      </Box>
    </Box>
  )
}
