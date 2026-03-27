import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Button, Grid, IconButton, Chip, Dialog, DialogContent, Menu, MenuItem, Paper, Stack, Tab, Tabs, Typography, } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AddIcon from '@mui/icons-material/Add';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { C } from '../theme';
// ─── Tracking timeline ────────────────────────────────────────────────────────
const TIMELINE = [
    { label: 'En producción', sub: 'Por definir', active: true, done: true },
    { label: 'Puerto de origen', sub: 'ETD · Por definir', done: false },
    { label: 'En tránsito marítimo', sub: 'Por definir', done: false },
    { label: 'Puerto de destino', sub: 'Descarga · Por definir', done: false },
    { label: 'En tránsito terrestre', sub: 'Por definir', done: false },
    { label: 'Entregado', sub: 'Por definir', done: false },
];
const IMPORT_VISUAL_STATE_KEY = 'prototype_import_fac_123456_state';
const UPLOADED_FILES_KEY = 'prototype_uploaded_invoice_names';
function getStoredImportVisualState() {
    if (typeof window === 'undefined')
        return 1;
    const raw = window.sessionStorage.getItem(IMPORT_VISUAL_STATE_KEY);
    const parsed = Number.parseInt(raw ?? '0', 10);
    if (parsed === 2 || parsed === 3)
        return parsed;
    return 1;
}
function persistImportVisualState(next) {
    if (typeof window === 'undefined')
        return;
    window.sessionStorage.setItem(IMPORT_VISUAL_STATE_KEY, String(next));
}
// ─── Component ────────────────────────────────────────────────────────────────
export default function ImportPage() {
    const navigate = useNavigate();
    const [tab, setTab] = useState(0);
    const [pagarAnchorEl, setPagarAnchorEl] = useState(null);
    const [transferModalOpen, setTransferModalOpen] = useState(false);
    const [importVisualState, setImportVisualState] = useState(getStoredImportVisualState());
    const pagarMenuOpen = Boolean(pagarAnchorEl);
    const showOperationsTable = importVisualState !== 1;
    const showDocumentTags = importVisualState !== 1;
    return (_jsxs(Layout, { children: [_jsxs(Box, { sx: { px: 4, py: 3 }, children: [_jsxs(Stack, { direction: "row", justifyContent: "space-between", alignItems: "center", mb: 2, children: [_jsxs(Stack, { direction: "row", gap: 1, children: [_jsx(Button, { startIcon: _jsx(ArrowBackIcon, { sx: { fontSize: 16 } }), onClick: () => navigate('/'), sx: {
                                            color: C.primary, fontFamily: '"Albert Sans", sans-serif',
                                            fontSize: '0.875rem', fontWeight: 500,
                                            height: 32, borderRadius: 24, px: 1.5,
                                            border: `1px solid transparent`,
                                            '&:hover': { bgcolor: C.lilaLight },
                                        }, children: "Volver" }), _jsx(Button, { variant: "outlined", onClick: () => {
                                            window.sessionStorage.removeItem(IMPORT_VISUAL_STATE_KEY);
                                            window.sessionStorage.removeItem(UPLOADED_FILES_KEY);
                                            setImportVisualState(1);
                                        }, sx: {
                                            fontFamily: '"Albert Sans", sans-serif',
                                            fontSize: '0.75rem',
                                            height: 32,
                                            borderRadius: 24,
                                            px: 1.5,
                                        }, children: "Reset estado (demo)" })] }), _jsxs(Stack, { direction: "row", alignItems: "center", gap: 1, children: [_jsx(Box, { sx: { width: 10, height: 10, borderRadius: '50%', bgcolor: C.success } }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 300, fontSize: '0.75rem', color: C.infoDark }, children: "\u00DAltima actualizaci\u00F3n: 20 Ago 2025, 12:54 p.m." })] })] }), _jsxs(Box, { sx: { mb: 2 }, children: [_jsxs(Stack, { direction: "row", justifyContent: "space-between", alignItems: "flex-start", mb: 1, children: [_jsxs(Stack, { direction: "row", alignItems: "center", gap: 1, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 400, fontSize: '1.75rem', color: C.textDark }, children: "Factura #FAC-123456" }), _jsx(Box, { sx: {
                                                    px: 1, py: 0.25,
                                                    bgcolor: C.lilaLight, borderRadius: 1,
                                                    border: `1px solid ${C.borderLight}`,
                                                }, children: _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.75rem', color: C.textMuted }, children: "\u2013" }) })] }), _jsx(Button, { variant: "contained", startIcon: _jsx(AddIcon, { sx: { fontSize: 16 } }), endIcon: _jsx(KeyboardArrowDownIcon, { sx: { fontSize: 16 } }), onClick: (e) => setPagarAnchorEl(e.currentTarget), sx: { height: 40, borderRadius: 24, px: 2, fontSize: '0.9rem' }, children: "Nueva operación" }), _jsxs(Menu, { anchorEl: pagarAnchorEl, open: pagarMenuOpen, onClose: () => setPagarAnchorEl(null), anchorOrigin: { vertical: 'bottom', horizontal: 'right' }, transformOrigin: { vertical: 'top', horizontal: 'right' }, PaperProps: {
                                            sx: {
                                                mt: 1,
                                                borderRadius: 2,
                                                border: `1px solid ${C.borderLight}`,
                                                minWidth: 280,
                                            },
                                        }, children: [_jsx(MenuItem, { onClick: () => {
                                                    setPagarAnchorEl(null);
                                                    navigate('/operation-request');
                                                }, sx: {
                                                    fontFamily: '"Albert Sans", sans-serif',
                                                    fontSize: '0.875rem',
                                                    bgcolor: C.lilaLight,
                                                    '&:hover': { bgcolor: C.lilaHover },
                                                }, children: "Usar cr\u00E9dito Finkargo" }), _jsx(MenuItem, { onClick: () => {
                                                    setPagarAnchorEl(null);
                                                    setTransferModalOpen(true);
                                                }, sx: {
                                                    fontFamily: '"Albert Sans", sans-serif',
                                                    fontSize: '0.875rem',
                                                }, children: "Realizar transferencia internacional" })] })] }), _jsxs(Stack, { direction: "row", alignItems: "center", gap: 2, flexWrap: "wrap", children: [_jsxs(Stack, { direction: "row", alignItems: "center", gap: 0.5, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid }, children: "\u26F4\uFE0F BL" }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid }, children: "#EGLV142501045077" })] }), _jsxs(Stack, { direction: "row", alignItems: "center", gap: 0.5, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid }, children: "\uD83D\uDCC6 ETA" }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid }, children: "26 Abr 2026" })] }), _jsx(Typography, { noWrap: true, sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, maxWidth: 280 }, children: "\uD83D\uDC64 CHINA VIGOR DRILLING OIL TOOLS A..." }), _jsx(Button, { endIcon: _jsx(OpenInNewIcon, { sx: { fontSize: 14 } }), sx: {
                                            color: C.primary, fontFamily: '"Albert Sans", sans-serif',
                                            fontSize: '0.875rem', height: 28, borderRadius: 24, px: 0.5,
                                            minWidth: 0,
                                            '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
                                        }, children: "Ver info" })] })] }), _jsx(Box, { sx: { borderBottom: `1px solid ${C.borderLight}`, mb: 0, bgcolor: C.bgWhite, borderRadius: '8px 8px 0 0' }, children: _jsx(Tabs, { value: tab, onChange: (_, v) => setTab(v), children: [
                                { label: 'Resumen', icon: null },
                                { label: 'Documentos', icon: _jsx(InsertDriveFileOutlinedIcon, { sx: { fontSize: 16 } }) },
                                { label: 'Gestión de pagos', icon: _jsx(PaymentsOutlinedIcon, { sx: { fontSize: 16 } }) },
                                { label: 'Notificaciones', icon: _jsx(NotificationsNoneOutlinedIcon, { sx: { fontSize: 16 } }) },
                            ].map((t) => (_jsx(Tab, { icon: t.icon ?? undefined, iconPosition: "start", label: t.label }, t.label))) }) }), tab === 0 && (_jsxs(Box, { sx: { bgcolor: C.bgWhite, borderRadius: '0 0 8px 8px', p: 3 }, children: [_jsx(Box, { sx: { mb: 4 }, children: _jsxs(Stack, { direction: "row", alignItems: "flex-start", position: "relative", children: [_jsx(Box, { sx: {
                                                position: 'absolute',
                                                top: 15, left: 28, right: 28,
                                                height: 2,
                                                bgcolor: C.borderLight,
                                                zIndex: 0,
                                            } }), TIMELINE.map((node, i) => (_jsxs(Box, { sx: { flex: 1, textAlign: 'center', position: 'relative', zIndex: 1 }, children: [_jsx(Box, { sx: { display: 'flex', justifyContent: 'center', mb: 1 }, children: _jsxs(Box, { sx: {
                                                            width: 32, height: 32,
                                                            borderRadius: '50%',
                                                            bgcolor: node.active ? C.successLight : node.done ? C.successLight : C.borderLight,
                                                            border: node.active ? `2px solid ${C.success}` : 'none',
                                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                            boxShadow: node.active ? `0 0 0 4px ${C.successBg}` : 'none',
                                                        }, children: [i < TIMELINE.length - 1 && (_jsx(Box, { sx: {
                                                                    position: 'absolute',
                                                                    top: 15, left: '50%', width: '100%',
                                                                    height: 2,
                                                                    bgcolor: node.done && !node.active ? C.success : 'transparent',
                                                                    zIndex: 0,
                                                                } })), _jsx(Box, { sx: {
                                                                    width: 12, height: 12, borderRadius: '50%',
                                                                    bgcolor: node.active ? C.success : node.done ? C.success : C.textMuted,
                                                                    opacity: node.done || node.active ? 1 : 0.3,
                                                                } })] }) }), _jsx(Typography, { sx: {
                                                        fontFamily: '"Albert Sans", sans-serif',
                                                        fontWeight: node.active ? 500 : 400,
                                                        fontSize: '0.8125rem',
                                                        color: node.active ? C.textDark : C.textMuted,
                                                        lineHeight: 1.3,
                                                    }, children: node.label }), _jsx(Typography, { sx: {
                                                        fontFamily: '"Albert Sans", sans-serif',
                                                        fontWeight: 300, fontSize: '0.75rem',
                                                        color: C.textMuted,
                                                    }, children: node.sub })] }, node.label)))] }) }), _jsxs(Grid, { container: true, spacing: 2.5, children: [_jsx(Grid, { size: { xs: 12, md: 7 }, children: _jsxs(Paper, { elevation: 0, sx: { border: `1px solid ${C.borderLight}`, borderRadius: 2, p: 3, height: '100%' }, children: [_jsxs(Stack, { direction: "row", justifyContent: "space-between", alignItems: "center", mb: 2.5, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1.125rem', color: C.textDark }, children: "Operaciones" }), _jsx(Stack, { direction: "row", gap: 1, children: _jsx(Button, { endIcon: _jsx(OpenInNewIcon, { sx: { fontSize: 13 } }), sx: { color: C.primary, fontFamily: '"Albert Sans", sans-serif', fontSize: '0.8125rem', height: 28, borderRadius: 24, px: 1.5, '&:hover': { bgcolor: C.lilaLight } }, children: importVisualState === 3 ? 'Ver todas' : 'Ir a mis operaciones' }) })] }), !showOperationsTable ? (_jsxs(Box, { sx: { textAlign: 'center', py: 4 }, children: [_jsx(Box, { sx: {
                                                                width: 48, height: 48, borderRadius: '50%',
                                                                bgcolor: C.bgPage,
                                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                mx: 'auto', mb: 2,
                                                            }, children: _jsx(PaymentsOutlinedIcon, { sx: { fontSize: 24, color: C.borderMid } }) }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1rem', color: C.textDark, mb: 1 }, children: "Solicita pagos a tus proveedores con el cupo de finkargo" }), _jsx(Button, { variant: "text", endIcon: _jsx(OpenInNewIcon, { sx: { fontSize: 14 } }), onClick: () => navigate('/operation-request'), sx: { height: 32, borderRadius: 16, px: 2, fontSize: '0.875rem' }, children: "Solicitar operaci\u00F3n" })] })) : (_jsxs(Box, { sx: { border: `1px solid ${C.borderLight}`, borderRadius: 1.5, overflow: 'hidden' }, children: [_jsxs(Stack, { direction: "row", justifyContent: "space-between", sx: { px: 2, py: 1, bgcolor: C.bgPage }, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', fontWeight: 600, color: C.textDark }, children: "Pagos" }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', fontWeight: 600, color: C.textDark }, children: "Valor" })] }), [
                                                            {
                                                                id: 'CO:900337026:1I1:PAG',
                                                                amount: '$ 17,863.00 USD',
                                                                status: 'Pago exitoso',
                                                                ref: '#INV-123456',
                                                                pct: '30%',
                                                                badgeColor: C.successLight,
                                                            },
                                                            ...(importVisualState === 3
                                                                ? [{
                                                                        id: 'CO:900337026:1I0:PAG',
                                                                        amount: '$ 11,908.67 USD',
                                                                        status: 'En revisión',
                                                                        ref: '#INV-123456',
                                                                        pct: '20%',
                                                                        badgeColor: '#FFF2DB',
                                                                    }]
                                                                : []),
                                                        ].map((payment) => (_jsxs(Box, { sx: { px: 2, py: 1.25, borderTop: `1px solid ${C.borderLight}` }, children: [_jsxs(Stack, { direction: "row", justifyContent: "space-between", alignItems: "center", mb: 0.25, children: [_jsxs(Stack, { direction: "row", alignItems: "center", gap: 1, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.95rem', color: C.primary }, children: payment.id }), _jsx(Chip, { label: payment.status, size: "small", sx: {
                                                                                        height: 22,
                                                                                        bgcolor: payment.badgeColor,
                                                                                        fontFamily: '"Albert Sans", sans-serif',
                                                                                        fontSize: '0.72rem',
                                                                                    } })] }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '1rem', fontWeight: 500, color: C.textDark }, children: payment.amount })] }), _jsxs(Stack, { direction: "row", justifyContent: "space-between", alignItems: "center", children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.84rem', color: C.textMuted }, children: "Europcell GmbH \u00B7 01 Sep 2025" }), _jsxs(Stack, { direction: "row", alignItems: "center", gap: 1, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.85rem', color: C.textMuted }, children: payment.ref }), _jsx(Chip, { label: payment.pct, size: "small", sx: {
                                                                                        height: 20,
                                                                                        bgcolor: C.lilaLight,
                                                                                        fontFamily: '"Albert Sans", sans-serif',
                                                                                        fontSize: '0.7rem',
                                                                                    } })] })] })] }, payment.id))), _jsx(Box, { sx: { px: 2, py: 1.25, bgcolor: C.infoBg, borderTop: `1px solid ${C.borderLight}` }, children: _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textDark }, children: "Puedes solicitar operaci\u00F3n por el 20% de #INV-123456" }) })] }))] }) }), _jsx(Grid, { size: { xs: 12, md: 5 }, children: _jsxs(Stack, { gap: 2.5, children: [_jsxs(Paper, { elevation: 0, sx: { border: `1px solid ${C.borderLight}`, borderRadius: 2, p: 2.5 }, children: [_jsxs(Stack, { direction: "row", justifyContent: "space-between", alignItems: "center", mb: 2, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1.125rem', color: C.textDark }, children: importVisualState === 1 ? 'Documentos cargados' : 'Documentos activos' }), _jsx(Stack, { direction: "row", alignItems: "center", gap: 1, children: _jsxs(Box, { sx: {
                                                                            px: 1, height: 24, borderRadius: 1,
                                                                            bgcolor: C.borderLight,
                                                                            display: 'flex', alignItems: 'center', gap: 0.5,
                                                                        }, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.75rem', fontWeight: 500, color: C.textDark }, children: importVisualState === 1 ? '2' : '3 de 4' }), _jsx(FileDownloadOutlinedIcon, { sx: { fontSize: 13, color: C.primary } })] }) })] }), [
                                                            { name: 'BL Master.png', tag: 'Ok' },
                                                            { name: 'Factura.PDF', tag: '5 discrepancias' },
                                                        ].map((doc) => (_jsxs(Stack, { direction: "row", alignItems: "center", gap: 1.5, sx: { py: 1.25, borderBottom: `1px solid ${C.borderLight}` }, children: [_jsx(InsertDriveFileOutlinedIcon, { sx: { fontSize: 18, color: C.primary, flexShrink: 0 } }), _jsx(Typography, { sx: { flex: 1, fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textDark }, children: doc.name }), showDocumentTags && doc.tag === 'Ok' && (_jsx(Chip, { label: "Ok", size: "small", sx: { height: 22, bgcolor: C.successLight, fontSize: '0.72rem', fontFamily: '"Albert Sans", sans-serif' } })), showDocumentTags && doc.tag === '5 discrepancias' && (_jsx(Chip, { label: "5 discrepancias", size: "small", sx: { height: 22, bgcolor: '#FDD5B0', fontSize: '0.72rem', fontFamily: '"Albert Sans", sans-serif' } })), _jsx(IconButton, { size: "small", sx: { p: 0.25 }, children: _jsx(MoreVertIcon, { sx: { fontSize: 16, color: C.textMuted } }) })] }, doc.name))), _jsx(Button, { endIcon: _jsx(OpenInNewIcon, { sx: { fontSize: 13 } }), sx: { mt: 1.5, color: C.primary, fontFamily: '"Albert Sans", sans-serif', fontSize: '0.8125rem', height: 28, borderRadius: 24, px: 0, '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' } }, children: "Ver documentos" })] }), _jsxs(Paper, { elevation: 0, sx: { border: `1px solid ${C.borderLight}`, borderRadius: 2, p: 2.5 }, children: [_jsxs(Stack, { direction: "row", justifyContent: "space-between", alignItems: "center", mb: 2, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1.125rem', color: C.textDark }, children: "Alertas" }), _jsx(IconButton, { size: "small", sx: { color: C.textMuted }, children: _jsx(KeyboardArrowDownIcon, { sx: { fontSize: 18 } }) })] }), _jsxs(Box, { sx: { textAlign: 'center', py: 2 }, children: [_jsxs(Box, { sx: { position: 'relative', display: 'inline-block', mb: 1.5 }, children: [_jsx(NotificationsNoneOutlinedIcon, { sx: { fontSize: 40, color: C.borderMid } }), _jsx(Box, { sx: {
                                                                                position: 'absolute', top: -2, right: -2,
                                                                                width: 16, height: 16, borderRadius: '50%',
                                                                                bgcolor: '#FFB5B5',
                                                                            } })] }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1rem', color: C.textDark, mb: 0.75 }, children: "Notificaciones" }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, lineHeight: 1.5, mb: 1.5 }, children: "Aqu\u00ED recibir\u00E1s todas las actualizaciones importantes sobre tu operaci\u00F3n." }), _jsx(Button, { endIcon: _jsx(OpenInNewIcon, { sx: { fontSize: 13 } }), sx: { color: C.primary, fontFamily: '"Albert Sans", sans-serif', fontSize: '0.8125rem', height: 28, borderRadius: 24, px: 0, '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' } }, children: "Ver todas" })] })] })] }) })] })] })), tab === 1 && (_jsx(Box, { sx: { bgcolor: C.bgWhite, borderRadius: '0 0 8px 8px', p: 3 }, children: _jsx(Typography, { sx: { color: C.textMuted, fontFamily: '"Albert Sans", sans-serif' }, children: "Vista de documentos \u2014 coming soon" }) })), tab === 2 && (_jsx(Box, { sx: { bgcolor: C.bgWhite, borderRadius: '0 0 8px 8px', p: 3 }, children: _jsx(Typography, { sx: { color: C.textMuted, fontFamily: '"Albert Sans", sans-serif' }, children: "Gesti\u00F3n de pagos \u2014 coming soon" }) })), tab === 3 && (_jsx(Box, { sx: { bgcolor: C.bgWhite, borderRadius: '0 0 8px 8px', p: 3 }, children: _jsx(Typography, { sx: { color: C.textMuted, fontFamily: '"Albert Sans", sans-serif' }, children: "Notificaciones \u2014 coming soon" }) }))] }), _jsx(Dialog, { open: transferModalOpen, onClose: () => setTransferModalOpen(false), maxWidth: "xs", fullWidth: true, children: _jsxs(DialogContent, { sx: { pt: 4, pb: 3, px: 4, textAlign: 'center' }, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.15rem', color: C.textDark, mb: 1.25 }, children: "Estamos trabajando para ofrecerte este servicio proximamente." }), _jsx(Button, { variant: "contained", fullWidth: true, onClick: () => setTransferModalOpen(false), sx: { mt: 1, height: 42, borderRadius: 24, fontFamily: '"Albert Sans", sans-serif' }, children: "Entendido" })] }) })] }));
}
