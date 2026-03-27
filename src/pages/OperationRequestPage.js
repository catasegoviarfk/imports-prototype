import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Button, Dialog, DialogContent, Paper, Stack, TextField, Typography } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import AddIcon from '@mui/icons-material/Add';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { C } from '../theme';
const steps = [
    'Facturas de la mercancía',
    'Información financiera',
    'Información operativa',
    'Seguros para tu mercancía',
    'Proveedores y bancos',
];
const IMPORT_VISUAL_STATE_KEY = 'prototype_import_fac_123456_state';
export default function OperationRequestPage() {
    const navigate = useNavigate();
    const [successOpen, setSuccessOpen] = useState(false);
    const handleSuccessClose = () => {
        const current = Number.parseInt(window.sessionStorage.getItem(IMPORT_VISUAL_STATE_KEY) ?? '1', 10);
        const nextState = current >= 2 ? 3 : 2;
        window.sessionStorage.setItem(IMPORT_VISUAL_STATE_KEY, String(nextState));
        setSuccessOpen(false);
        navigate('/');
    };
    return (_jsx(Layout, { children: _jsxs(Box, { sx: { bgcolor: C.bgPage, minHeight: '100vh' }, children: [_jsxs(Paper, { elevation: 1, sx: { borderRadius: 0, px: 6, pt: 2, pb: 1 }, children: [_jsxs(Stack, { direction: "row", alignItems: "center", justifyContent: "space-between", mb: 2, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 700, fontSize: '1.5rem', color: C.primaryDark }, children: "Solicitud de operaci\u00F3n" }), _jsx(Button, { variant: "outlined", sx: {
                                        borderColor: C.primaryDark,
                                        color: C.primaryDark,
                                        borderWidth: 2,
                                        borderRadius: 24,
                                        fontFamily: '"Albert Sans", sans-serif',
                                        textTransform: 'none',
                                        px: 2.5,
                                    }, children: "Guardar y salir" })] }), _jsx(Stack, { direction: "row", spacing: 3, children: steps.map((label, idx) => (_jsx(Box, { sx: { flex: 1, pb: 0.75, borderBottom: `2px solid ${idx === 0 ? C.primary : C.borderMid}` }, children: _jsxs(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: idx === 0 ? C.textDark : C.textMuted }, children: [idx + 1, ". ", label] }) }, label))) })] }), _jsx(Box, { sx: { px: 6, py: 3 }, children: _jsxs(Paper, { elevation: 0, sx: { p: 3.5, borderRadius: 1, border: `1px solid ${C.borderLight}` }, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 700, fontSize: '1.75rem', color: C.textDark, mb: 0.5 }, children: "Facturas de la mercanc\u00EDa" }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.95rem', color: C.textMid, mb: 3 }, children: "Adjunta las facturas de tu proveedor y la divisa en la que se encuentran." }), _jsx(TextField, { size: "small", label: "Divisa *", defaultValue: "USD", sx: { width: 220, mb: 5 }, InputProps: { endAdornment: _jsx(KeyboardArrowDownIcon, { sx: { color: C.textMuted } }) } }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 700, fontSize: '1.5rem', color: C.textDark, mb: 0.5 }, children: "Adjunta las facturas" }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.95rem', color: C.textMid, mb: 4 }, children: "Selecciona el tipo de documento: factura o proforma, y adj\u00FAntalo. Los archivos deben ser en formato PDF y no superar los 16 MB." }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 700, fontSize: '1.1rem', color: C.textDark, mb: 2 }, children: "Factura # 1" }), _jsx(TextField, { size: "small", label: "Tipo de documento *", defaultValue: "Factura", sx: { width: 300, mb: 3 }, InputProps: { endAdornment: _jsx(KeyboardArrowDownIcon, { sx: { color: C.textMuted } }) } }), _jsxs(Stack, { direction: "row", spacing: 3, mb: 3, children: [_jsx(TextField, { size: "small", label: "N\u00FAmero de la factura *", defaultValue: "JHFF-39403-01", sx: { width: 300 } }), _jsx(TextField, { size: "small", label: "Valor de la factura *", defaultValue: "20,000", sx: { width: 300 } }), _jsx(TextField, { size: "small", label: "Fecha de la factura *", defaultValue: "22 Nov 2023", sx: { width: 220 }, InputProps: { endAdornment: _jsx(CalendarTodayOutlinedIcon, { sx: { color: C.textMuted, fontSize: 18 } }) } })] }), _jsxs(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.9rem', color: C.textDark, mb: 1 }, children: ["Documento de la factura ", _jsx(Box, { component: "span", sx: { color: C.error }, children: "*requerido" })] }), _jsxs(Stack, { direction: "row", alignItems: "center", spacing: 1, sx: { border: `1px solid ${C.borderMid}`, borderRadius: 1.5, px: 1.25, py: 1, mb: 3, maxWidth: 980 }, children: [_jsx(Typography, { sx: { flex: 1, fontFamily: '"Albert Sans", sans-serif', color: C.textDark }, children: "Archivo.pdf" }), _jsx(VisibilityOutlinedIcon, { sx: { color: C.primary, fontSize: 19 } }), _jsx(FileDownloadOutlinedIcon, { sx: { color: C.primary, fontSize: 19 } }), _jsx(DeleteOutlineOutlinedIcon, { sx: { color: C.primary, fontSize: 19 } })] }), _jsx(Button, { variant: "outlined", startIcon: _jsx(AddIcon, {}), sx: {
                                    borderWidth: 2,
                                    borderColor: C.primaryDark,
                                    color: C.primaryDark,
                                    borderRadius: 20,
                                    textTransform: 'none',
                                    fontFamily: '"Albert Sans", sans-serif',
                                    mb: 5,
                                }, children: "Agregar factura adicional" }), _jsxs(Stack, { direction: "row", justifyContent: "space-between", alignItems: "center", children: [_jsx(Button, { startIcon: _jsx(ArrowBackIosNewIcon, { sx: { fontSize: 14 } }), sx: { textTransform: 'none', fontFamily: '"Albert Sans", sans-serif', color: C.primary }, children: "Atr\u00E1s" }), _jsx(Button, { variant: "contained", onClick: () => setSuccessOpen(true), sx: { borderRadius: 24, px: 3.5, textTransform: 'none', fontFamily: '"Albert Sans", sans-serif' }, children: "Siguiente" })] })] }) }), _jsx(Dialog, { open: successOpen, onClose: handleSuccessClose, maxWidth: "xs", fullWidth: true, PaperProps: { sx: { borderRadius: 3 } }, children: _jsxs(DialogContent, { sx: { pt: 4, pb: 3, px: 4, textAlign: 'center' }, children: [_jsx(Box, { sx: {
                                    width: 56,
                                    height: 56,
                                    borderRadius: '50%',
                                    bgcolor: C.infoBg,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    mx: 'auto',
                                    mb: 2,
                                }, children: _jsx(CheckCircleIcon, { sx: { color: C.primary, fontSize: 28 } }) }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.25rem', color: C.textDark, mb: 1 }, children: "Has enviado correctamente la solicitud de operaci\u00F3n." }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, mb: 3, lineHeight: 1.5 }, children: "Te enviaremos los documentos relacionados para tu aprobaci\u00F3n y firma." }), _jsx(Button, { variant: "contained", fullWidth: true, onClick: handleSuccessClose, sx: { height: 42, borderRadius: 24, fontSize: '0.9rem' }, children: "Continuar" })] }) })] }) }));
}
