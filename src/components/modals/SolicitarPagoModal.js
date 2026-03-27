import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Button, Dialog, DialogContent, IconButton, Stack, Typography, } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { C } from '../../theme';
const UPLOADED_FILES_KEY = 'prototype_uploaded_invoice_names';
const IMPORT_VISUAL_STATE_KEY = 'prototype_import_fac_123456_state';
// ─── Step 0 – modal-new ──────────────────────────────────────────────────────
function StepNew({ onNext }) {
    const benefits = [
        'Tu solicitud llega precompletada – solo revisas y confirmas',
        'Seguimiento de tu carga en tiempo real',
        'Alertas de pago y fechas clave',
    ];
    return (_jsxs(Box, { sx: { textAlign: 'center', px: 0.5 }, children: [_jsx(Box, { sx: {
                    width: 56, height: 56, borderRadius: '50%',
                    bgcolor: C.infoBg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    mx: 'auto', mb: 2,
                }, children: _jsx(AutoAwesomeIcon, { sx: { color: C.infoDark, fontSize: 26 } }) }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.5rem', color: C.textDark, mb: 1 }, children: "\u00A1Solicitar un pago ahora es m\u00E1s f\u00E1cil!" }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, mb: 3, lineHeight: 1.5 }, children: "Sube tu factura y documento de transporte y nosotros llenamos tu solicitud autom\u00E1ticamente." }), _jsx(Stack, { gap: 1.25, mb: 3, sx: { textAlign: 'left' }, children: benefits.map((b, i) => (_jsxs(Stack, { direction: "row", alignItems: "center", gap: 1.5, sx: { bgcolor: '#F5F6FF', borderRadius: 2, px: 2, py: 1.25 }, children: [_jsx(CheckCircleIcon, { sx: { color: C.primary, fontSize: 18, flexShrink: 0 } }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid }, children: b })] }, i))) }), _jsx(Button, { variant: "contained", fullWidth: true, endIcon: _jsx("span", { style: { fontSize: 16 }, children: "\u2192" }), onClick: onNext, sx: { height: 44, borderRadius: 24, fontSize: '0.9rem' }, children: "Solicitar pago" })] }));
}
// ─── Step 1 – modal-docs-upload ──────────────────────────────────────────────
function StepDocsUpload({ files, onFilesChange, onNext, }) {
    const [dragging, setDragging] = useState(false);
    const inputRef = useRef(null);
    const addFiles = useCallback((raw) => {
        if (!raw)
            return;
        const next = Array.from(raw).map((f) => ({
            name: f.name,
            size: f.size > 1024 * 1024
                ? `${(f.size / 1024 / 1024).toFixed(1)} MB`
                : `${Math.max(1, Math.round(f.size / 1024))} KB`,
        }));
        onFilesChange([...files, ...next]);
    }, [files, onFilesChange]);
    const isUploaded = files.length > 0;
    return (_jsxs(Box, { sx: { px: 0.5 }, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.25rem', color: C.textDark, mb: 1, textAlign: 'center' }, children: "\u00BFQu\u00E9 importaci\u00F3n quieres pagar?" }), _jsxs(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, mb: 2.5, textAlign: 'center', lineHeight: 1.5 }, children: ["Sube tu factura o proforma y el documento de transporte (BL u otro).", ' ', "Si no los tienes, puedes subirlos despu\u00E9s."] }), _jsxs(Stack, { direction: "row", alignItems: "flex-start", gap: 1.5, sx: { bgcolor: C.infoBg, border: `1px solid ${C.borderMid}`, borderRadius: 2, px: 2, py: 1.5, mb: 2.5 }, children: [_jsx(AutoAwesomeIcon, { sx: { color: C.infoDark, fontSize: 18, mt: 0.25, flexShrink: 0 } }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.8125rem', color: C.textMid, lineHeight: 1.5 }, children: "Extraemos los datos y llenamos tu solicitud autom\u00E1ticamente. Solo revisas y confirmas lo que falta." })] }), _jsxs(Box, { onClick: () => {
                    if (inputRef.current)
                        inputRef.current.value = '';
                    inputRef.current?.click();
                }, onDragOver: (e) => { e.preventDefault(); setDragging(true); }, onDragLeave: () => setDragging(false), onDrop: (e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }, sx: {
                    border: `1.5px dashed ${dragging ? C.primary : C.borderMid}`,
                    borderRadius: 2,
                    p: 3,
                    textAlign: 'center',
                    cursor: 'pointer',
                    bgcolor: dragging ? C.lilaLight : 'transparent',
                    transition: 'all 0.15s',
                    mb: 1.5,
                    '&:hover': { borderColor: C.primary, bgcolor: C.lilaLight },
                }, children: [_jsx("input", { ref: inputRef, type: "file", multiple: true, accept: ".pdf,.xml,.png,.jpg", style: { display: 'none' }, onChange: (e) => addFiles(e.target.files) }), _jsx(CloudUploadOutlinedIcon, { sx: { fontSize: 32, color: C.primary, mb: 1 } }), _jsxs(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid }, children: ["Arr\u00E1stralos a", ' ', _jsx(Box, { component: "span", sx: { color: C.primary, fontWeight: 500 }, children: "haz clic aqu\u00ED para subirlos" })] })] }), files.map((f, i) => (_jsxs(Stack, { direction: "row", alignItems: "center", gap: 1.5, sx: {
                    px: 2, py: 1.25, mb: 0.75,
                    border: `1px solid ${C.borderLight}`,
                    borderRadius: 1.5,
                    bgcolor: C.bgWhite,
                }, children: [_jsx(InsertDriveFileOutlinedIcon, { sx: { fontSize: 18, color: C.primary, flexShrink: 0 } }), _jsx(Typography, { noWrap: true, sx: { flex: 1, fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textDark }, children: f.name }), _jsx(Typography, { sx: { fontSize: '0.75rem', color: C.textMuted, flexShrink: 0 }, children: f.size }), _jsx(IconButton, { size: "small", sx: { color: C.primary, p: 0.25 }, children: _jsx(FileDownloadOutlinedIcon, { sx: { fontSize: 16 } }) })] }, i))), _jsx(Button, { variant: "contained", fullWidth: true, disabled: !isUploaded, onClick: onNext, sx: { mt: 2, height: 44, borderRadius: 24, fontSize: '0.9rem' }, children: "Registrar importaci\u00F3n y continuar" })] }));
}
// ─── Step 3 – modal-invoice-found ─────────────────────────────────────────────
function StepInvoiceFound({ onNext, onNew }) {
    return (_jsxs(Box, { sx: { px: 0.5 }, children: [_jsxs(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.25rem', color: C.textDark, mb: 1.25, textAlign: 'center' }, children: ["Ya tenemos esta factura registrada.", ' ', _jsx("br", {}), "\u00BFQuieres asociarla a la importaci\u00F3n?"] }), _jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, mb: 2.5, textAlign: 'center', lineHeight: 1.5 }, children: "Si la asocias, tu solicitud de pago llegar\u00E1 con los campos listos \u2014 sin afectar las operaciones que ya tienes registradas." }), _jsxs(Box, { sx: {
                    border: `1.5px solid ${C.borderLight}`,
                    borderRadius: 2,
                    p: 2,
                    mb: 3,
                }, children: [_jsxs(Stack, { direction: "row", justifyContent: "space-between", alignItems: "center", mb: 1.5, children: [_jsx(Typography, { sx: { fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '0.9375rem', color: C.textDark }, children: "Factura #FAC-123456" }), _jsx(IconButton, { size: "small", sx: { color: C.primary, p: 0.25 }, children: _jsx(FileDownloadOutlinedIcon, { sx: { fontSize: 16 } }) })] }), _jsxs(Stack, { direction: "row", gap: 2.5, flexWrap: "wrap", children: [_jsxs(Stack, { direction: "row", alignItems: "center", gap: 0.75, children: [_jsx(PersonOutlineIcon, { sx: { fontSize: 15, color: C.primary } }), _jsx(Typography, { sx: { fontFamily: '"Epilogue", sans-serif', fontSize: '0.8125rem', color: C.textMid }, children: "Nombre de..." })] }), _jsxs(Stack, { direction: "row", alignItems: "center", gap: 0.75, children: [_jsx(CalendarTodayOutlinedIcon, { sx: { fontSize: 14, color: C.primary } }), _jsx(Typography, { sx: { fontFamily: '"Epilogue", sans-serif', fontSize: '0.8125rem', color: C.textMid }, children: "5 marzo 2026" })] }), _jsxs(Stack, { direction: "row", alignItems: "center", gap: 0.75, children: [_jsx(AttachMoneyIcon, { sx: { fontSize: 15, color: C.primary } }), _jsx(Typography, { sx: { fontFamily: '"Epilogue", sans-serif', fontSize: '0.8125rem', color: C.textMid, fontWeight: 500 }, children: "25,000 USD" })] })] })] }), _jsx(Button, { variant: "contained", fullWidth: true, onClick: onNext, sx: { mb: 1.5, height: 44, borderRadius: 24, fontSize: '0.9rem' }, children: "Asociar y continuar" }), _jsx(Button, { fullWidth: true, onClick: onNew, sx: {
                    color: C.primary,
                    fontFamily: '"Albert Sans", sans-serif',
                    fontSize: '0.875rem',
                    height: 36,
                    '&:hover': { bgcolor: C.lilaLight },
                }, children: "Registrar una nueva" })] }));
}
// ─── Main modal ───────────────────────────────────────────────────────────────
export default function SolicitarPagoModal({ open, onClose, }) {
    const navigate = useNavigate();
    const [step, setStep] = useState('modal-new');
    const [files, setFiles] = useState([]);
    const handleClose = () => {
        setStep('modal-new');
        setFiles([]);
        onClose();
    };
    const handleConfirm = (targetState) => {
        sessionStorage.setItem(IMPORT_VISUAL_STATE_KEY, String(targetState));
        handleClose();
        navigate('/import/FAC-123456');
    };
    const goToUpload = () => setStep('modal-docs-upload');
    const goToUploaded = () => setStep('modal-docs-uploaded');
    const getStoredFileKeys = () => {
        try {
            const raw = sessionStorage.getItem(UPLOADED_FILES_KEY);
            if (!raw)
                return [];
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        }
        catch {
            return [];
        }
    };
    const setStoredFileKeys = (keys) => {
        try {
            sessionStorage.setItem(UPLOADED_FILES_KEY, JSON.stringify(keys));
        }
        catch {
            // Best-effort persistence for prototype flow.
        }
    };
    // When files change, advance to step 2 (docs-uploaded) automatically
    const handleFilesChange = (f) => {
        setFiles(f);
        if (f.length > 0 && step === 'modal-docs-upload') {
            setStep('modal-docs-uploaded');
        }
    };
    const handleContinueFromUpload = () => {
        if (files.length === 0)
            return;
        // Use filename as duplicate key for prototype flow.
        const currentKeys = files.map((f) => f.name.trim().toLowerCase());
        const storedKeys = getStoredFileKeys();
        const hasDuplicate = currentKeys.some((k) => storedKeys.includes(k));
        if (hasDuplicate) {
            setStep('modal-invoice-found');
            return;
        }
        setStoredFileKeys([...new Set([...storedKeys, ...currentKeys])]);
        handleConfirm(1);
    };
    return (_jsxs(Dialog, { open: open, onClose: handleClose, maxWidth: "xs", fullWidth: true, PaperProps: { sx: { borderRadius: 3, maxWidth: 560 } }, children: [_jsx(Box, { sx: { position: 'absolute', top: 12, right: 12, zIndex: 1 }, children: _jsx(IconButton, { onClick: handleClose, size: "small", sx: { color: C.primary }, children: _jsx(CloseIcon, { fontSize: "small" }) }) }), _jsxs(DialogContent, { sx: { pt: 4, pb: 3, px: 4 }, children: [step === 'modal-new' && _jsx(StepNew, { onNext: goToUpload }), (step === 'modal-docs-upload' || step === 'modal-docs-uploaded') && (_jsx(StepDocsUpload, { files: files, onFilesChange: handleFilesChange, onNext: files.length > 0 ? handleContinueFromUpload : goToUploaded })), step === 'modal-invoice-found' && (_jsx(StepInvoiceFound, { onNext: () => handleConfirm(2), onNew: () => handleConfirm(2) }))] })] }));
}
