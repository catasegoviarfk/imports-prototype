import { Box, Tooltip } from '@mui/material'
import RestartAltOutlinedIcon from '@mui/icons-material/RestartAltOutlined'
import { useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { C } from '../theme'
import sidebarAddressBookIcon from '../assets/icons/sidebar-address-book.svg'
import sidebarCompassIcon from '../assets/icons/sidebar-compass.svg'
import sidebarMoneyBillsActiveIcon from '../assets/icons/sidebar-money-bills-active.svg'
import sidebarMoneyBillsIcon from '../assets/icons/sidebar-money-bills.svg'
import sidebarMoneyCheckIcon from '../assets/icons/sidebar-money-check.svg'
import sidebarRadarIcon from '../assets/icons/sidebar-radar.svg'
import sidebarShipDefaultIcon from '../assets/icons/sidebar-ship-default.svg'
import sidebarShipIcon from '../assets/icons/sidebar-ship.svg'
import logoFk from '../assets/icons/logo-fk.svg'

interface NavIconProps {
  iconSrc: string
  activeIconSrc?: string
  label: string
  active?: boolean
  onClick?: () => void
}

function NavIcon({ iconSrc, activeIconSrc, label, active, onClick }: NavIconProps) {
  return (
    <Tooltip title={label} placement="right">
      <Box
        onClick={onClick}
        sx={{
          width: 40, height: 40,
          borderRadius: 1,
          bgcolor: active ? C.bgWhite : 'rgba(255,255,255,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
          transition: 'background-color 0.15s',
          '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
        }}
      >
        <Box
          component="img"
          src={active && activeIconSrc ? activeIconSrc : iconSrc}
          alt={label}
          sx={{
            width: 20,
            height: 20,
            objectFit: 'contain',
          }}
        />
      </Box>
    </Tooltip>
  )
}

export default function Sidebar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isImportacionesActive = pathname.startsWith('/import')
  const isOperacionesActive = !isImportacionesActive
  const handleResetDemoState = () => {
    window.sessionStorage.removeItem('prototype_import_fac_123456_state')
    window.sessionStorage.removeItem('prototype_uploaded_invoice_names')
    window.location.assign('/')
  }

  return (
    <Box
      component="aside"
      sx={{
        position: 'fixed',
        left: 0, top: 0,
        width: 56, height: '100vh',
        bgcolor: C.sidebarBg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        py: 1.5,
        gap: 0,
        zIndex: 100,
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <Box sx={{ mb: 2.5, mt: 0.5 }}>
        <Box
          sx={{
            width: 28, height: 28,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Box component="img" src={logoFk} alt="Finkargo" sx={{ width: 28, height: 21, objectFit: 'contain' }} />
        </Box>
      </Box>

      {/* Nav icons */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <NavIcon iconSrc={sidebarCompassIcon} label="Panel de navegación" />
        <NavIcon
          iconSrc={sidebarShipDefaultIcon}
          activeIconSrc={sidebarShipIcon}
          label="Importaciones"
          active={isImportacionesActive}
        />
        <NavIcon
          iconSrc={sidebarMoneyBillsIcon}
          activeIconSrc={sidebarMoneyBillsActiveIcon}
          label="Operaciones"
          active={isOperacionesActive}
          onClick={() => navigate('/')}
        />
        <NavIcon iconSrc={sidebarRadarIcon} label="Analiza" />
        <NavIcon iconSrc={sidebarAddressBookIcon} label="Directorio de proveedores" />
        <NavIcon iconSrc={sidebarMoneyCheckIcon} label="Estado de cuenta" />
      </Box>
      <Tooltip title="Reset estado demo" placement="right">
        <Box
          onClick={handleResetDemoState}
          sx={{
            mt: 'auto',
            mb: 1,
            width: 40,
            height: 40,
            borderRadius: 1,
            bgcolor: 'rgba(255,255,255,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
          }}
        >
          <RestartAltOutlinedIcon sx={{ color: C.bgWhite, fontSize: 20 }} />
        </Box>
      </Tooltip>
    </Box>
  )
}
