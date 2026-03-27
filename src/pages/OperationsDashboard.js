import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Button, Chip, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tab, Tabs, Typography, } from '@mui/material';
import CalculateOutlinedIcon from '@mui/icons-material/CalculateOutlined';
import AddIcon from '@mui/icons-material/Add';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import SolicitarPagoModal from '../components/modals/SolicitarPagoModal';
import { C } from '../theme';
// ─── Balance cards ────────────────────────────────────────────────────────────
const BALANCE_CARDS = [
    { label: 'Aprobado', value: '$ 370,000 USD', icon: '📄' },
    { label: 'Disponible', value: '$ 43,272.5 USD', icon: '👜', chevron: true },
    { label: 'Utilizado', value: '$ 326,727.51 USD', icon: '🤲' },
    { label: 'Pendiente por desembolsar', value: '$ 0 USD', icon: '⬆️', chevron: true },
];
// ─── Table data (exact from Figma) ────────────────────────────────────────────
const ROWS = [
    {
        id: 'OP-0010',
        nOp: '0010', nFac: 'IN8251',
        creado: 'Mar 17, 2026', total: '$10,000 USD',
        proveedor: 'Europcell Gmb...', importacion: '#FAC-123456',
        puertoOrigen: 'LAREDO', puertoDestino: 'VERACRUZ',
        status: 'Desembolsada', statusColor: '#F9B43A', statusBg: '#FFF2DB',
    },
    {
        id: 'OP-0009',
        nOp: '0009', nFac: 'IN3826',
        creado: 'Mar 17, 2026', total: '$10,000 USD',
        proveedor: 'Provi S.A.S', importacion: '+ Agregar',
        puertoOrigen: 'KOTKA', puertoDestino: 'VERACRUZ',
        status: 'Desembolsada', statusColor: '#F9B43A', statusBg: '#FFF2DB',
    },
    {
        id: 'OP-125',
        nOp: 'OP 125', nFac: 'IN15711',
        creado: 'Mar 17, 2026', total: '$10,000 USD',
        proveedor: 'Provi S.A.S', importacion: '+ Agregar',
        puertoOrigen: 'GDYNIA', puertoDestino: 'VERACRUZ',
        status: 'Finalizada', statusColor: C.primary, statusBg: C.lilaLight,
    },
    {
        id: 'OP-1099',
        nOp: 'OP 1099', nFac: 'IN0570',
        creado: 'Mar 17, 2026', total: '$10,000 USD',
        proveedor: 'Provi S.A.S', importacion: '+ Agregar',
        puertoOrigen: 'GDYNIA', puertoDestino: 'VERACRUZ',
        status: 'En tránsito', statusColor: C.success, statusBg: C.successBg,
    },
];
const TAB_ITEMS = [
    { label: 'Todas', count: 5 },
    { label: 'Aprobadas', count: 2 },
    { label: 'Desembolsadas', count: 3 },
    { label: 'Borradores', count: 0 },
];
// ─── Component ────────────────────────────────────────────────────────────────
export default function OperationsDashboard() {
    const navigate = useNavigate();
    const [tab, setTab] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    return (_jsxs(Layout, { children: [_jsxs(Box, { sx: { px: 4, py: 3, maxWidth: 1200, mx: 'auto' }, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.5rem', color: C.textDark, mb: 2 }, children: "Operaciones" }), _jsx(Stack, { direction: "row", gap: 1.5, mb: 3, flexWrap: "wrap", children: BALANCE_CARDS.map((card) => (_jsxs(Paper, { elevation: 0, sx: {
                                flex: 1, minWidth: 200,
                                border: `1px solid ${C.borderLight}`,
                                borderRadius: 2, p: 2,
                                display: 'flex', flexDirection: 'column', gap: 0.75,
                            }, children: [_jsxs(Stack, { direction: "row", alignItems: "center", gap: 1, children: [_jsx(Typography, { sx: { fontSize: '1.125rem' }, children: card.icon }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '1rem', color: C.textMuted }, children: card.label }), card.chevron && (_jsx(Box, { sx: { ml: 0.5, color: C.textMuted, fontSize: 16 }, children: "\u2304" }))] }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1rem', color: C.textDark }, children: card.value })] }, card.label))) }), _jsx(Box, { sx: { borderBottom: `1px solid ${C.borderLight}`, mb: 0 }, children: _jsx(Tabs, { value: tab, onChange: (_, v) => setTab(v), children: TAB_ITEMS.map((t) => (_jsx(Tab, { label: _jsxs(Stack, { direction: "row", alignItems: "center", gap: 0.75, children: [_jsx("span", { children: t.label }), _jsx(Box, { sx: {
                                                minWidth: 20, height: 20, borderRadius: 10,
                                                bgcolor: tab === TAB_ITEMS.indexOf(t) ? C.lilaLight : '#F3F3F8',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                px: 0.75,
                                            }, children: _jsx(Typography, { sx: {
                                                    fontFamily: '"Albert Sans", sans-serif',
                                                    fontSize: '0.7rem', fontWeight: 500,
                                                    color: tab === TAB_ITEMS.indexOf(t) ? C.primary : C.textMuted,
                                                }, children: t.count }) })] }) }, t.label))) }) }), _jsxs(Box, { sx: { mt: 2.5, mb: 1 }, children: [_jsxs(Stack, { direction: "row", justifyContent: "space-between", alignItems: "center", mb: 1.5, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.25rem', color: C.textDark }, children: "Todas las operaciones" }), _jsxs(Stack, { direction: "row", alignItems: "center", gap: 1.5, children: [_jsx(Button, { startIcon: _jsx(CalculateOutlinedIcon, { sx: { fontSize: 18 } }), sx: {
                                                    color: C.primary, fontFamily: '"Albert Sans", sans-serif',
                                                    fontSize: '0.875rem', fontWeight: 500,
                                                    height: 32, px: 1.5,
                                                    '&:hover': { bgcolor: C.lilaLight },
                                                }, children: "Cotizar operaci\u00F3n" }), _jsx(Button, { variant: "contained", startIcon: _jsx(AddIcon, { sx: { fontSize: 16 } }), onClick: () => setModalOpen(true), sx: { height: 32, px: 2, fontSize: '0.875rem', borderRadius: 24 }, children: "Nueva operación" })] })] }), _jsx(TableContainer, { component: Paper, elevation: 0, sx: { border: `1px solid ${C.borderLight}`, borderRadius: 2, overflow: 'hidden' }, children: _jsxs(Table, { size: "small", children: [_jsx(TableHead, { children: _jsxs(TableRow, { children: [_jsx(TableCell, { sx: { width: 32, px: 1 }, children: _jsx(CheckBoxOutlineBlankIcon, { sx: { fontSize: 16, color: C.textMuted, display: 'block' } }) }), ['Nº operación', 'Nº factura', 'Creado', 'Total', 'Proveedor', 'Importación', 'Puerto origen', 'Puerto destino', 'Estado', ''].map((h) => (_jsx(TableCell, { children: h }, h)))] }) }), _jsx(TableBody, { children: ROWS.map((row) => (_jsxs(TableRow, { onClick: () => navigate(`/import/${row.id}`), sx: { cursor: 'pointer' }, children: [_jsx(TableCell, { sx: { px: 1 }, children: _jsx(CheckBoxOutlineBlankIcon, { sx: { fontSize: 16, color: C.borderMid, display: 'block' } }) }), _jsx(TableCell, { sx: { color: C.textDark, fontWeight: 400 }, children: row.nOp }), _jsx(TableCell, { sx: { color: C.textDark }, children: row.nFac }), _jsx(TableCell, { children: row.creado }), _jsx(TableCell, { sx: { color: C.textDark }, children: row.total }), _jsx(TableCell, { children: row.proveedor }), _jsx(TableCell, { children: _jsx(Typography, { sx: {
                                                                fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem',
                                                                color: C.primary, cursor: 'pointer', fontWeight: 500,
                                                                textDecoration: 'underline',
                                                                textDecorationColor: `${C.primary}60`,
                                                            }, children: row.importacion }) }), _jsx(TableCell, { children: row.puertoOrigen }), _jsx(TableCell, { children: row.puertoDestino }), _jsx(TableCell, { children: _jsx(Chip, { label: row.status, size: "small", sx: {
                                                                bgcolor: row.statusBg,
                                                                color: row.statusColor,
                                                                fontWeight: 600,
                                                                fontSize: '0.72rem',
                                                                height: 22,
                                                            } }) }), _jsx(TableCell, { sx: { px: 1 }, children: _jsx(MoreVertIcon, { sx: { fontSize: 18, color: C.textMuted } }) })] }, row.id))) })] }) })] })] }), _jsx(SolicitarPagoModal, { open: modalOpen, onClose: () => setModalOpen(false) })] }));
}
