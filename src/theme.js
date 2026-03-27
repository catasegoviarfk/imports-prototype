import { createTheme } from '@mui/material/styles';
// ─── Exact values from Figma ─────────────────────────────────────────────────
export const C = {
    sidebarBg: '#060735',
    sidebarIcon: '#3A3D9C', // inactive icon bg
    primary: '#2128B1', // kingBlue – buttons, active elements
    primaryDark: '#1C229A',
    primaryLight: '#3B46D3', // text links
    lilaLight: '#F1F2FF', // active tab bg, light chip fill
    lilaHover: '#E8EAFF',
    textDark: '#0A0F48', // headings
    textMid: '#393A55', // subtitles
    textMuted: '#696E9E', // table labels
    textLabel: '#69699E',
    borderLight: '#EAEAFF',
    borderMid: '#D6DDF7',
    bgPage: '#F9FAFB',
    bgWhite: '#FFFFFF',
    success: '#2CA14D',
    successLight: '#AAEAA8',
    successBg: '#E0F7E6',
    warning: '#F9B43A',
    warningBg: '#FFF2DB',
    error: '#CC071E',
    errorBg: '#FFB5B5',
    infoBg: '#E2F3FF',
    infoDark: '#004B81',
    sparkBlue: '#78F7FF',
};
export const theme = createTheme({
    palette: {
        primary: { main: C.primary, dark: C.primaryDark, light: C.lilaLight, contrastText: '#fff' },
        success: { main: C.success, light: C.successBg },
        warning: { main: C.warning, light: C.warningBg },
        error: { main: C.error, light: C.errorBg },
        background: { default: C.bgPage, paper: C.bgWhite },
        text: { primary: C.textDark, secondary: C.textMuted },
        divider: C.borderLight,
    },
    typography: {
        fontFamily: '"Albert Sans", sans-serif',
        h1: { fontWeight: 600, fontSize: '1.5rem', color: C.textDark },
        h2: { fontWeight: 600, fontSize: '1.25rem', color: C.textDark },
        h3: { fontWeight: 600, fontSize: '1.125rem', color: C.textDark },
        h4: { fontWeight: 600, fontSize: '1rem', color: C.textDark },
        subtitle1: { fontWeight: 500, fontSize: '0.9375rem', color: C.textMid },
        body1: { fontSize: '0.875rem', color: C.textMid, fontFamily: '"Albert Sans", sans-serif' },
        body2: { fontSize: '0.8125rem', color: C.textMuted, fontFamily: '"Albert Sans", sans-serif' },
        caption: { fontSize: '0.75rem', color: C.textMuted },
    },
    shape: { borderRadius: 8 },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontFamily: '"Albert Sans", sans-serif',
                    fontWeight: 500,
                    fontSize: '0.875rem',
                    borderRadius: 24, // pill shape — from design r=24
                    boxShadow: 'none',
                    '&:hover': { boxShadow: 'none' },
                },
                containedPrimary: {
                    backgroundColor: C.primary,
                    '&:hover': { backgroundColor: C.primaryDark },
                },
                outlinedPrimary: {
                    borderColor: C.primary,
                    color: C.primary,
                    '&:hover': { backgroundColor: C.lilaLight, borderColor: C.primary },
                },
                text: {
                    '&:hover': { backgroundColor: 'transparent' },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: { fontWeight: 600, fontSize: '0.75rem', borderRadius: 6, fontFamily: '"Albert Sans", sans-serif' },
            },
        },
        MuiTab: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontFamily: '"Albert Sans", sans-serif',
                    fontWeight: 400,
                    fontSize: '0.875rem',
                    color: C.textMuted,
                    minHeight: 40,
                    padding: '0 16px',
                    '&.Mui-selected': { fontWeight: 500, color: C.primary },
                },
            },
        },
        MuiTabs: {
            styleOverrides: {
                indicator: { backgroundColor: C.primary, height: 3, borderRadius: '3px 3px 0 0' },
                root: { minHeight: 40 },
            },
        },
        MuiTableHead: {
            styleOverrides: {
                root: {
                    '& .MuiTableCell-head': {
                        fontFamily: '"Albert Sans", sans-serif',
                        fontWeight: 500,
                        fontSize: '0.8125rem',
                        color: C.textMuted,
                        backgroundColor: C.lilaLight,
                        padding: '10px 16px',
                        borderBottom: `1px solid ${C.borderLight}`,
                    },
                },
            },
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    padding: '12px 16px',
                    fontSize: '0.875rem',
                    fontFamily: '"Albert Sans", sans-serif',
                    borderBottom: `1px solid ${C.borderLight}`,
                    color: C.textDark,
                },
            },
        },
        MuiCssBaseline: {
            styleOverrides: {
                'html, body, #root': {
                    fontFamily: '"Albert Sans", sans-serif',
                },
                '*': {
                    fontFamily: '"Albert Sans", sans-serif',
                },
            },
        },
        MuiTableRow: {
            styleOverrides: {
                root: {
                    '&:last-child td': { borderBottom: 0 },
                    '&:hover': { backgroundColor: '#FAFBFF' },
                    cursor: 'default',
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: { borderRadius: 16, boxShadow: '0 24px 64px rgba(6,7,53,0.28)' },
                root: {
                    '& .MuiBackdrop-root': { backgroundColor: 'rgba(6,7,53,0.72)' },
                },
            },
        },
        MuiDivider: {
            styleOverrides: { root: { borderColor: C.borderLight } },
        },
    },
});
