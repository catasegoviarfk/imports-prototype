import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Tooltip } from '@mui/material';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { C } from '../theme';
import sidebarAddressBookIcon from '../assets/icons/sidebar-address-book.svg';
import sidebarCompassIcon from '../assets/icons/sidebar-compass.svg';
import sidebarMoneyBillsActiveIcon from '../assets/icons/sidebar-money-bills-active.svg';
import sidebarMoneyBillsIcon from '../assets/icons/sidebar-money-bills.svg';
import sidebarMoneyCheckIcon from '../assets/icons/sidebar-money-check.svg';
import sidebarRadarIcon from '../assets/icons/sidebar-radar.svg';
import sidebarShipDefaultIcon from '../assets/icons/sidebar-ship-default.svg';
import sidebarShipIcon from '../assets/icons/sidebar-ship.svg';
import logoFk from '../assets/icons/logo-fk.svg';
function NavIcon({ iconSrc, activeIconSrc, label, active, onClick }) {
    return (_jsx(Tooltip, { title: label, placement: "right", children: _jsx(Box, { onClick: onClick, sx: {
                width: 40, height: 40,
                borderRadius: 1,
                bgcolor: active ? C.bgWhite : 'rgba(255,255,255,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background-color 0.15s',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' },
            }, children: _jsx(Box, { component: "img", src: active && activeIconSrc ? activeIconSrc : iconSrc, alt: label, sx: {
                    width: 20,
                    height: 20,
                    objectFit: 'contain',
                } }) }) }));
}
export default function Sidebar() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const isImportacionesActive = pathname.startsWith('/import');
    const isOperacionesActive = !isImportacionesActive;
    return (_jsxs(Box, { component: "aside", sx: {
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
        }, children: [_jsx(Box, { sx: { mb: 2.5, mt: 0.5 }, children: _jsx(Box, { sx: {
                        width: 28, height: 28,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }, children: _jsx(Box, { component: "img", src: logoFk, alt: "Finkargo", sx: { width: 28, height: 21, objectFit: 'contain' } }) }) }), _jsxs(Box, { sx: { display: 'flex', flexDirection: 'column', gap: 1 }, children: [_jsx(NavIcon, { iconSrc: sidebarCompassIcon, label: "Panel de navegaci\u00F3n" }), _jsx(NavIcon, { iconSrc: sidebarShipDefaultIcon, activeIconSrc: sidebarShipIcon, label: "Importaciones", active: isImportacionesActive }), _jsx(NavIcon, { iconSrc: sidebarMoneyBillsIcon, activeIconSrc: sidebarMoneyBillsActiveIcon, label: "Operaciones", active: isOperacionesActive, onClick: () => navigate('/') }), _jsx(NavIcon, { iconSrc: sidebarRadarIcon, label: "Analiza" }), _jsx(NavIcon, { iconSrc: sidebarAddressBookIcon, label: "Directorio de proveedores" }), _jsx(NavIcon, { iconSrc: sidebarMoneyCheckIcon, label: "Estado de cuenta" })] })] }));
}
