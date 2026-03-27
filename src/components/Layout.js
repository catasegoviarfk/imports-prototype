import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box } from '@mui/material';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { C } from '../theme';
export default function Layout({ children }) {
    return (_jsxs(Box, { sx: { display: 'flex', minHeight: '100vh', bgcolor: C.bgPage }, children: [_jsx(Sidebar, {}), _jsxs(Box, { sx: {
                    marginLeft: '56px',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '100vh',
                    minWidth: 0,
                }, children: [_jsx(TopBar, {}), _jsx(Box, { sx: { flex: 1, overflow: 'auto' }, children: children })] })] }));
}
