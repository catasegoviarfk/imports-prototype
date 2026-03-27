import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Badge, Box, Divider, IconButton, Stack, Typography } from '@mui/material';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { C } from '../theme';
export default function TopBar() {
    return (_jsxs(Box, { component: "header", sx: {
            height: 48,
            bgcolor: C.bgWhite,
            borderBottom: `1px solid ${C.borderLight}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            px: 3,
            gap: 2,
            flexShrink: 0,
        }, children: [_jsx(IconButton, { size: "small", sx: { p: 0.5 }, children: _jsx(Badge, { badgeContent: "4", sx: {
                        '& .MuiBadge-badge': {
                            bgcolor: C.error,
                            color: '#fff',
                            fontSize: '0.6rem',
                            minWidth: 14,
                            height: 14,
                            fontFamily: '"Albert Sans", sans-serif',
                            fontWeight: 600,
                        },
                    }, children: _jsx(NotificationsNoneIcon, { sx: { fontSize: 22, color: C.textDark } }) }) }), _jsx(Divider, { orientation: "vertical", flexItem: true, sx: { borderColor: C.borderMid, my: 0.75 } }), _jsxs(Stack, { direction: "row", alignItems: "center", gap: 0.5, sx: { cursor: 'pointer' }, children: [_jsx(Typography, { sx: {
                            fontFamily: '"Albert Sans", sans-serif',
                            fontSize: '0.875rem',
                            fontWeight: 400,
                            color: C.textDark,
                        }, children: "Nombre Empresa" }), _jsx(KeyboardArrowDownIcon, { sx: { fontSize: 18, color: C.textDark } })] })] }));
}
