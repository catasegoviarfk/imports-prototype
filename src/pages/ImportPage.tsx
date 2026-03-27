import {
  Box, Button, Grid, IconButton,
  Chip, Dialog, DialogContent, Menu, MenuItem, Paper, Snackbar, Stack, Tab, Tabs, Typography,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined'
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined'
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined'
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined'
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import AddLinkOutlinedIcon from '@mui/icons-material/AddLinkOutlined'
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import CloseIcon from '@mui/icons-material/Close'
import AddIcon from '@mui/icons-material/Add'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import GestionDocumentalTab from '../components/GestionDocumentalTab'
import { C } from '../theme'
import arrowUpRightIcon from '../assets/icons/arrow-up-right.svg'

// ─── Tracking timeline ────────────────────────────────────────────────────────
const TIMELINE = [
  { label: 'En producción',          sub: 'Por definir', active: true, done: true },
  { label: 'Puerto de origen',       sub: 'ETD · Por definir',           done: false },
  { label: 'En tránsito marítimo',   sub: 'Por definir',                  done: false },
  { label: 'Puerto de destino',      sub: 'Descarga · Por definir',       done: false },
  { label: 'En tránsito terrestre',  sub: 'Por definir',                  done: false },
  { label: 'Entregado',              sub: 'Por definir',                  done: false },
]

const IMPORT_VISUAL_STATE_KEY = 'prototype_import_fac_123456_state'
const UPLOADED_FILES_KEY = 'prototype_uploaded_invoice_names'
const IMPORT_AUTOFLOW_TO_OPERATION_REQUEST_KEY = 'prototype_import_autoflow_to_operation_request'

type ImportVisualState = 1 | 2 | 3 | 4

function getStoredImportVisualState(): ImportVisualState {
  if (typeof window === 'undefined') return 1
  const raw = window.sessionStorage.getItem(IMPORT_VISUAL_STATE_KEY)
  const parsed = Number.parseInt(raw ?? '0', 10)
  if (parsed === 2 || parsed === 3 || parsed === 4) return parsed
  return 1
}

function persistImportVisualState(next: ImportVisualState) {
  if (typeof window === 'undefined') return
  window.sessionStorage.setItem(IMPORT_VISUAL_STATE_KEY, String(next))
}

const FIGMA_TEXT_DARK = '#060735'
const OPERACION_PROVEEDOR_CARDS = [
  {
    title: 'Proveedor de Mercancía',
    icon: Inventory2OutlinedIcon,
    actorCode: 'MER',
    actorLabel: 'Proveedor de mercancía en la operación',
    infoSectionTitle: 'Información del proveedor',
    infoLabels: ['Nombre o razón social', 'País de origen', 'Documento fiscal / referencia'],
  },
  {
    title: 'Agente de carga',
    icon: LocalShippingOutlinedIcon,
    actorCode: 'FWD',
    actorLabel: 'Agente de carga en la operación',
    infoSectionTitle: 'Información del agente',
    infoLabels: ['Nombre del agente', 'País de operación', 'Referencia de embarque / BL'],
  },
] as const

function OperacionProveedoresSection() {
  return (
    <Box sx={{ mt: 4, width: '100%' }}>
      <Typography
        sx={{
          fontFamily: '"Albert Sans", sans-serif',
          fontWeight: 500,
          fontSize: '1.125rem',
          lineHeight: 1.4,
          color: FIGMA_TEXT_DARK,
          mb: 2,
        }}
      >
        Proveedores de la operación
      </Typography>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        flexWrap="wrap"
        gap={3}
        sx={{ alignItems: 'stretch' }}
      >
        {OPERACION_PROVEEDOR_CARDS.map(({ title, icon: Icon, actorCode, actorLabel, infoSectionTitle, infoLabels }) => (
          <Paper
            key={title}
            elevation={0}
            sx={{
              flex: { md: '1 1 280px' },
              minWidth: { md: 280 },
              maxWidth: { md: 480 },
              width: { xs: '100%', md: 'auto' },
              bgcolor: C.bgWhite,
              border: `1px solid ${C.borderMid}`,
              borderLeftWidth: 6,
              borderLeftColor: C.borderMid,
              borderRadius: 2,
              pl: 3,
              pr: 2,
              py: 2,
              boxShadow: '0px 4px 20px rgba(108, 109, 140, 0.15)',
            }}
          >
            <Stack spacing={1.5}>
              <Stack direction="row" alignItems="center" gap={1} flexWrap="nowrap">
                <Icon sx={{ fontSize: 29, color: C.primary, flexShrink: 0 }} />
                <Typography
                  sx={{
                    flex: 1,
                    fontFamily: '"Albert Sans", sans-serif',
                    fontSize: '0.875rem',
                    color: FIGMA_TEXT_DARK,
                    lineHeight: 1.4,
                    minWidth: 0,
                  }}
                >
                  {title}
                </Typography>
                <Box sx={{ bgcolor: C.warningBg, px: 1, py: 0.5, borderRadius: '6px', flexShrink: 0 }}>
                  <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.75rem', color: FIGMA_TEXT_DARK }}>
                    Pendiente
                  </Typography>
                </Box>
              </Stack>
              <Box
                sx={{
                  pt: 0.5,
                  borderTop: `1px solid ${C.borderLight}`,
                }}
              >
                <Stack spacing={1.25}>
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: '"Albert Sans", sans-serif',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        color: '#A7A8C3',
                        lineHeight: 1.4,
                        mb: 0.25,
                      }}
                    >
                      Identificador del actor
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: '"Albert Sans", sans-serif',
                        fontSize: '0.8125rem',
                        color: FIGMA_TEXT_DARK,
                        lineHeight: 1.4,
                      }}
                    >
                      {actorCode} · {actorLabel}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: '"Albert Sans", sans-serif',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        color: FIGMA_TEXT_DARK,
                        lineHeight: 1.4,
                        mb: 0.75,
                      }}
                    >
                      {infoSectionTitle}
                    </Typography>
                    <Stack component="ul" spacing={0.5} sx={{ m: 0, pl: 2.5, listStyleType: 'disc' }}>
                      {infoLabels.map((label) => (
                        <Typography
                          key={label}
                          component="li"
                          sx={{
                            fontFamily: '"Albert Sans", sans-serif',
                            fontSize: '0.8125rem',
                            color: '#A7A8C3',
                            lineHeight: 1.45,
                            display: 'list-item',
                          }}
                        >
                          {label}
                        </Typography>
                      ))}
                    </Stack>
                  </Box>
                </Stack>
              </Box>
            </Stack>
          </Paper>
        ))}
    </Stack>
    </Box>
  )
}

// ─── Component ────────────────────────────────────────────────────────────────
const AUTO_FLOW_DELAY_MS = 3000

export default function ImportPage() {
  const navigate = useNavigate()
  const currentImportId = 'FAC-123456'
  const autoFlowTimerRef = useRef<number | null>(null)
  const [tab, setTab] = useState(0)
  const [pagarAnchorEl, setPagarAnchorEl] = useState<null | HTMLElement>(null)
  const [transferModalOpen, setTransferModalOpen] = useState(false)
  const [importVisualState, setImportVisualState] = useState<ImportVisualState>(getStoredImportVisualState())
  const [showAutoFlowToast, setShowAutoFlowToast] = useState(false)
  const pagarMenuOpen = Boolean(pagarAnchorEl)
  const showOperationsTable = importVisualState !== 1

  const payments = (() => {
    if (importVisualState === 1) return []
    if (importVisualState === 2) {
      return [{
        id: 'CO:900337026:1I1:PAG',
        amount: '$ 17,863.00 USD',
        status: 'En revisión',
        ref: '#INV-123456',
        pct: '30%',
        badgeColor: '#FFF2DB',
        badgeTextColor: C.textDark,
      }]
    }
    if (importVisualState === 3) {
      return [
        {
          id: 'CO:900337026:1I1:PAG',
          amount: '$ 17,863.00 USD',
          status: 'En revisión',
          ref: '#INV-123456',
          pct: '30%',
          badgeColor: '#FFF2DB',
          badgeTextColor: C.textDark,
        },
        {
          id: 'CO:900337026:1I0:PAG',
          amount: '$ 11,908.67 USD',
          status: 'En revisión',
          ref: '#INV-123456',
          pct: '20%',
          badgeColor: '#FFF2DB',
          badgeTextColor: C.textDark,
        },
      ]
    }
    return [{
      id: 'CO:900337026:1I0:PAG',
      amount: '$ 11,908.67 USD',
      status: 'Finalizado',
      ref: '#INV-123456',
      pct: '20%',
      badgeColor: C.successLight,
      badgeTextColor: C.success,
    }]
  })()

  const invoiceRef = '#INV-123456'
  const usedPctForInvoice = payments
    .filter((payment) => payment.ref === invoiceRef)
    .reduce((sum, payment) => sum + Number.parseInt(payment.pct.replace('%', ''), 10), 0)
  const availablePctForInvoice = Math.max(0, 70 - usedPctForInvoice)
  const arrowIcon = (
    <Box component="img" src={arrowUpRightIcon} alt="arrow" sx={{ width: 20, height: 20, objectFit: 'contain' }} />
  )

  const operacionesPaper = (
    <Box
      sx={{
        flex: 1,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2.5} sx={{ flexShrink: 0 }}>
        <Typography
          sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1.125rem', color: C.textDark }}
        >
          Operaciones
        </Typography>
        <Stack direction="row" gap={1}>
          <Button
            endIcon={arrowIcon}
            onClick={() => navigate('/')}
            sx={{ color: C.primary, fontFamily: '"Albert Sans", sans-serif', fontSize: '0.8125rem', height: 28, borderRadius: 24, px: 1.5, '&:hover': { bgcolor: C.lilaLight } }}
          >
            {importVisualState === 3 ? 'Ver todas' : 'Ir a mis operaciones'}
          </Button>
        </Stack>
      </Stack>

      {!showOperationsTable ? (
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: `1px solid ${C.borderLight}`,
            borderRadius: 1.5,
            textAlign: 'center',
            py: 4,
            px: 2,
          }}
        >
          <Box>
            <Box
              sx={{
                width: 48, height: 48, borderRadius: '50%',
                bgcolor: C.bgPage,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                mx: 'auto', mb: 2,
              }}
            >
              <PaymentsOutlinedIcon sx={{ fontSize: 24, color: C.borderMid }} />
            </Box>
            <Typography
              sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1rem', color: C.textDark, mb: 1 }}
            >
              Solicita pagos a tus proveedores con el cupo de finkargo
            </Typography>
            <Stack direction="row" justifyContent="center" gap={1} sx={{ mt: 1 }}>
              <Button
                variant="text"
                endIcon={arrowIcon}
                onClick={() => navigate('/operation-request', { state: { importId: currentImportId } })}
                sx={{ height: 32, borderRadius: 16, px: 1.5, fontSize: '0.875rem' }}
              >
                Solicita una operación
              </Button>
              <Button
                variant="text"
                onClick={() => setTab(1)}
                sx={{ height: 32, borderRadius: 16, px: 1.5, fontSize: '0.875rem' }}
              >
                Vincula una operación
              </Button>
            </Stack>
          </Box>
        </Box>
      ) : (
        <Stack spacing={0} alignItems="stretch" sx={{ flex: 1, minHeight: 0 }}>
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              minHeight: 0,
              border: `1px solid ${C.borderLight}`,
              borderRadius: 1.5,
              overflow: 'hidden',
            }}
          >
            <Stack direction="row" justifyContent="space-between" sx={{ px: 2, py: 1, bgcolor: C.bgPage, flexShrink: 0 }}>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', fontWeight: 600, color: C.textDark }}>
                Pagos
              </Typography>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', fontWeight: 600, color: C.textDark }}>
                Valor
              </Typography>
            </Stack>

            <Box sx={{ flex: 1, overflow: 'auto', minHeight: 0 }}>
              {payments.map((payment) => (
                <Box key={payment.id} sx={{ px: 2, py: 1.25, borderTop: `1px solid ${C.borderLight}` }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.25}>
                    <Stack direction="row" alignItems="center" gap={1}>
                      <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.95rem', color: C.primary }}>
                        {payment.id}
                      </Typography>
                      <Chip
                        label={payment.status}
                        size="small"
                        sx={{
                          height: 22,
                          bgcolor: payment.badgeColor,
                          color: payment.badgeTextColor,
                          fontFamily: '"Albert Sans", sans-serif',
                          fontSize: '0.72rem',
                        }}
                      />
                    </Stack>
                    <Stack direction="row" alignItems="center" gap={0.5}>
                      <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '1rem', fontWeight: 500, color: C.textDark }}>
                        {payment.amount}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() => navigate('/operation-request', { state: { importId: currentImportId } })}
                        sx={{ p: 0.25 }}
                      >
                        <Box component="img" src={arrowUpRightIcon} alt="Ver solicitud" sx={{ width: 20, height: 20, objectFit: 'contain' }} />
                      </IconButton>
                    </Stack>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.84rem', color: C.textMuted }}>
                      Europcell GmbH · 01 Sep 2025
                    </Typography>
                    <Stack direction="row" alignItems="center" gap={1}>
                      <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.85rem', color: C.textMuted }}>
                        {payment.ref}
                      </Typography>
                      <Chip
                        label={payment.pct}
                        size="small"
                        sx={{
                          height: 20,
                          bgcolor: C.lilaLight,
                          fontFamily: '"Albert Sans", sans-serif',
                          fontSize: '0.7rem',
                        }}
                      />
                    </Stack>
                  </Stack>
                </Box>
              ))}
            </Box>

            <Box sx={{ px: 2, py: 1.25, bgcolor: C.infoBg, borderTop: `1px solid ${C.borderLight}`, flexShrink: 0 }}>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textDark }}>
                Puedes solicitar operación por el {availablePctForInvoice}% de {invoiceRef}
              </Typography>
            </Box>
          </Box>
          <Button
            variant="outlined"
            startIcon={<AddLinkOutlinedIcon sx={{ fontSize: 18 }} />}
            onClick={() => setTab(1)}
            sx={{
              mt: 2,
              alignSelf: 'flex-start',
              flexShrink: 0,
              borderRadius: 24,
              textTransform: 'none',
              fontFamily: '"Albert Sans", sans-serif',
              fontSize: '0.875rem',
              borderColor: C.primary,
              color: C.primary,
              px: 2,
              '&:hover': { borderColor: C.primary, bgcolor: C.lilaLight },
            }}
          >
            Vincular operación
          </Button>
        </Stack>
      )}
    </Box>
  )

  const clearAutoFlowTimer = useCallback(() => {
    if (autoFlowTimerRef.current != null) {
      clearTimeout(autoFlowTimerRef.current)
      autoFlowTimerRef.current = null
    }
  }, [])

  const goToOperationRequestFromAutoflow = useCallback(() => {
    clearAutoFlowTimer()
    window.sessionStorage.removeItem(IMPORT_AUTOFLOW_TO_OPERATION_REQUEST_KEY)
    setShowAutoFlowToast(false)
    navigate('/operation-request', { state: { importId: currentImportId } })
  }, [clearAutoFlowTimer, navigate, currentImportId])

  const dismissAutoFlowToast = useCallback(() => {
    clearAutoFlowTimer()
    window.sessionStorage.removeItem(IMPORT_AUTOFLOW_TO_OPERATION_REQUEST_KEY)
    setShowAutoFlowToast(false)
  }, [clearAutoFlowTimer])

  useEffect(() => {
    const shouldAutoFlow = window.sessionStorage.getItem(IMPORT_AUTOFLOW_TO_OPERATION_REQUEST_KEY) === '1'
    if (!shouldAutoFlow) return

    setShowAutoFlowToast(true)
    autoFlowTimerRef.current = window.setTimeout(() => {
      goToOperationRequestFromAutoflow()
    }, AUTO_FLOW_DELAY_MS)

    return () => clearAutoFlowTimer()
  }, [clearAutoFlowTimer, goToOperationRequestFromAutoflow])

  return (
    <Layout>
      <Box sx={{ px: 4, py: 3 }}>
        {/* Top action row */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Button
            startIcon={<ArrowBackIcon sx={{ fontSize: 16 }} />}
            onClick={() => navigate('/')}
            sx={{
              color: C.primary, fontFamily: '"Albert Sans", sans-serif',
              fontSize: '0.875rem', fontWeight: 500,
              height: 32, borderRadius: 24, px: 1.5,
              border: `1px solid transparent`,
              '&:hover': { bgcolor: C.lilaLight },
            }}
          >
            Volver
          </Button>

          <Stack direction="row" alignItems="center" gap={1}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: C.success }} />
            <Typography
              sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 300, fontSize: '0.75rem', color: C.infoDark }}
            >
              Última actualización: 20 Ago 2025, 12:54 p.m.
            </Typography>
          </Stack>
        </Stack>

        {/* Import header */}
        <Box sx={{ mb: 2 }}>
          {/* Title row */}
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
            <Stack direction="row" alignItems="center" gap={1}>
              <Typography
                sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 400, fontSize: '1.75rem', color: C.textDark }}
              >
                Factura #FAC-123456
              </Typography>
              <Box
                sx={{
                  px: 1, py: 0.25,
                  bgcolor: C.lilaLight, borderRadius: 1,
                  border: `1px solid ${C.borderLight}`,
                }}
              >
                <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.75rem', color: C.textMuted }}>
                  –
                </Typography>
              </Box>
            </Stack>
            <Button
              variant="contained"
              startIcon={<AddIcon sx={{ fontSize: 16 }} />}
              endIcon={<KeyboardArrowDownIcon sx={{ fontSize: 16 }} />}
              onClick={(e) => setPagarAnchorEl(e.currentTarget)}
              sx={{ height: 40, borderRadius: 24, px: 2, fontSize: '0.9rem' }}
            >
              Nueva operación
            </Button>
            <Menu
              anchorEl={pagarAnchorEl}
              open={pagarMenuOpen}
              onClose={() => setPagarAnchorEl(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              PaperProps={{
                sx: {
                  mt: 1,
                  borderRadius: 2,
                  border: `1px solid ${C.borderLight}`,
                  minWidth: 280,
                },
              }}
            >
              <MenuItem
                onClick={() => {
                  setPagarAnchorEl(null)
                  navigate('/operation-request', { state: { importId: currentImportId } })
                }}
                sx={{
                  fontFamily: '"Albert Sans", sans-serif',
                  fontSize: '0.875rem',
                  bgcolor: C.lilaLight,
                  '&:hover': { bgcolor: C.lilaHover },
                }}
              >
                Usar crédito Finkargo
              </MenuItem>
              <MenuItem
                onClick={() => {
                  setPagarAnchorEl(null)
                  setTransferModalOpen(true)
                }}
                sx={{
                  fontFamily: '"Albert Sans", sans-serif',
                  fontSize: '0.875rem',
                }}
              >
                Realizar transferencia internacional
              </MenuItem>
            </Menu>
          </Stack>

          {/* Metadata row */}
          <Stack direction="row" alignItems="center" gap={2} flexWrap="wrap">
            <Stack direction="row" alignItems="center" gap={0.5}>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid }}>
                ⛴️ BL
              </Typography>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid }}>
                #EGLV142501045077
              </Typography>
            </Stack>
            <Stack direction="row" alignItems="center" gap={0.5}>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid }}>
                📆 ETA
              </Typography>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid }}>
                26 Abr 2026
              </Typography>
            </Stack>
            <Typography
              noWrap
              sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, maxWidth: 280 }}
            >
              👤 CHINA VIGOR DRILLING OIL TOOLS A...
            </Typography>
            <Button
              endIcon={arrowIcon}
              sx={{
                color: C.primary, fontFamily: '"Albert Sans", sans-serif',
                fontSize: '0.875rem', height: 28, borderRadius: 24, px: 0.5,
                minWidth: 0,
                '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
              }}
            >
              Ver info
            </Button>
          </Stack>
        </Box>

        {/* Tabs */}
        <Box sx={{ borderBottom: `1px solid ${C.borderLight}`, mb: 0, bgcolor: C.bgWhite, borderRadius: '8px 8px 0 0' }}>
          <Tabs value={tab} onChange={(_, v) => setTab(v)}>
            {[
              { label: 'Resumen', icon: null },
              { label: 'Documentos', icon: <FolderOpenOutlinedIcon sx={{ fontSize: 16 }} /> },
              { label: 'Gestión de pagos', icon: <PaymentsOutlinedIcon sx={{ fontSize: 16 }} /> },
            ].map((t) => (
              <Tab
                key={t.label}
                icon={t.icon ?? undefined}
                iconPosition="start"
                label={t.label}
              />
            ))}
          </Tabs>
        </Box>

        {/* ── Tab 0: Resumen ── */}
        {tab === 0 && (
          <Box sx={{ bgcolor: C.bgWhite, borderRadius: '0 0 8px 8px', p: 3 }}>
            {/* Tracking timeline */}
            <Box sx={{ mb: 4 }}>
              <Stack direction="row" alignItems="flex-start" position="relative">
                {/* Connecting line */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 15, left: 28, right: 28,
                    height: 2,
                    bgcolor: C.borderLight,
                    zIndex: 0,
                  }}
                />
                {TIMELINE.map((node, i) => (
                  <Box key={node.label} sx={{ flex: 1, textAlign: 'center', position: 'relative', zIndex: 1 }}>
                    {/* Circle */}
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                      <Box
                        sx={{
                          width: 32, height: 32,
                          borderRadius: '50%',
                          bgcolor: node.active ? C.successLight : node.done ? C.successLight : C.borderLight,
                          border: node.active ? `2px solid ${C.success}` : 'none',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          boxShadow: node.active ? `0 0 0 4px ${C.successBg}` : 'none',
                        }}
                      >
                        {i < TIMELINE.length - 1 && (
                          <Box
                            sx={{
                              position: 'absolute',
                              top: 15, left: '50%', width: '100%',
                              height: 2,
                              bgcolor: node.done && !node.active ? C.success : 'transparent',
                              zIndex: 0,
                            }}
                          />
                        )}
                        {/* Icon inside circle */}
                        <Box
                          sx={{
                            width: 12, height: 12, borderRadius: '50%',
                            bgcolor: node.active ? C.success : node.done ? C.success : C.textMuted,
                            opacity: node.done || node.active ? 1 : 0.3,
                          }}
                        />
                      </Box>
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: '"Albert Sans", sans-serif',
                        fontWeight: node.active ? 500 : 400,
                        fontSize: '0.8125rem',
                        color: node.active ? C.textDark : C.textMuted,
                        lineHeight: 1.3,
                      }}
                    >
                      {node.label}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: '"Albert Sans", sans-serif',
                        fontWeight: 300, fontSize: '0.75rem',
                        color: C.textMuted,
                      }}
                    >
                      {node.sub}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>

            {/* 2-column grid */}
            <Grid container spacing={2.5} sx={{ alignItems: 'stretch' }}>
              {/* Left — Pagos */}
              <Grid size={{ xs: 12, md: 7 }} sx={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                {operacionesPaper}
              </Grid>

              {/* Right column */}
              <Grid size={{ xs: 12, md: 5 }}>
                <Stack gap={2.5}>
                  {/* Documentos activos */}
                  <Paper elevation={0} sx={{ border: `1px solid ${C.borderLight}`, borderRadius: 2, p: 2.5 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                      <Typography
                        sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1.125rem', color: C.textDark }}
                      >
                        Documentos cargados
                      </Typography>
                      <Stack direction="row" alignItems="center" gap={1}>
                        <Box
                          sx={{
                            px: 1, height: 24, borderRadius: 1,
                            bgcolor: C.borderLight,
                            display: 'flex', alignItems: 'center', gap: 0.5,
                          }}
                        >
                          <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.75rem', fontWeight: 500, color: C.textDark }}>
                            2
                          </Typography>
                          <FileDownloadOutlinedIcon sx={{ fontSize: 13, color: C.primary }} />
                        </Box>
                      </Stack>
                    </Stack>

                    {/* Document rows */}
                    {[
                      { name: 'BL Master.png' },
                      { name: 'Factura.PDF' },
                    ].map((doc) => (
                      <Stack
                        key={doc.name}
                        direction="row"
                        alignItems="center"
                        gap={1.5}
                        sx={{ py: 1.25, borderBottom: `1px solid ${C.borderLight}` }}
                      >
                        <InsertDriveFileOutlinedIcon sx={{ fontSize: 18, color: C.primary, flexShrink: 0 }} />
                        <Typography
                          sx={{ flex: 1, fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textDark }}
                        >
                          {doc.name}
                        </Typography>
                        <IconButton size="small" sx={{ p: 0.25 }}>
                          <MoreVertIcon sx={{ fontSize: 16, color: C.textMuted }} />
                        </IconButton>
                      </Stack>
                    ))}

                    <Button
                      endIcon={arrowIcon}
                      onClick={() => setTab(1)}
                      sx={{ mt: 1.5, color: C.primary, fontFamily: '"Albert Sans", sans-serif', fontSize: '0.8125rem', height: 28, borderRadius: 24, px: 0, '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' } }}
                    >
                      Ver documentos
                    </Button>
                  </Paper>

                  {/* Alertas */}
                  <Paper elevation={0} sx={{ border: `1px solid ${C.borderLight}`, borderRadius: 2, p: 2.5 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                      <Typography
                        sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1.125rem', color: C.textDark }}
                      >
                        Alertas
                      </Typography>
                      <IconButton size="small" sx={{ color: C.textMuted }}>
                        <KeyboardArrowDownIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Stack>

                    {/* Notification empty state */}
                    <Box sx={{ textAlign: 'center', py: 2 }}>
                      <Box sx={{ position: 'relative', display: 'inline-block', mb: 1.5 }}>
                        <NotificationsNoneOutlinedIcon sx={{ fontSize: 40, color: C.borderMid }} />
                        <Box
                          sx={{
                            position: 'absolute', top: -2, right: -2,
                            width: 16, height: 16, borderRadius: '50%',
                            bgcolor: '#FFB5B5',
                          }}
                        />
                      </Box>
                      <Typography
                        sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1rem', color: C.textDark, mb: 0.75 }}
                      >
                        Notificaciones
                      </Typography>
                      <Typography
                        sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, lineHeight: 1.5, mb: 1.5 }}
                      >
                        Aquí recibirás todas las actualizaciones importantes sobre tu operación.
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: '"Albert Sans", sans-serif',
                          fontSize: '0.8125rem',
                          color: C.textMuted,
                          fontWeight: 500,
                        }}
                      >
                        Próximamente
                      </Typography>
                    </Box>
                  </Paper>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* ── Tab 1: Documentos (gestión documental) ── */}
        {tab === 1 && <GestionDocumentalTab />}

        {/* ── Tab 2: Gestión de pagos ── */}
        {tab === 2 && (
          <Box sx={{ bgcolor: C.bgWhite, borderRadius: '0 0 8px 8px', p: 3, display: 'flex', flexDirection: 'column', minHeight: 360 }}>
            <Grid container sx={{ flex: 1, alignItems: 'stretch', minHeight: 0 }}>
              <Grid size={{ xs: 12, md: 7 }} sx={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                {operacionesPaper}
              </Grid>
            </Grid>
            {showOperationsTable && <OperacionProveedoresSection />}
          </Box>
        )}

      </Box>
      <Dialog open={transferModalOpen} onClose={() => setTransferModalOpen(false)} maxWidth="xs" fullWidth>
        <DialogContent sx={{ pt: 4, pb: 3, px: 4, textAlign: 'center' }}>
          <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.15rem', color: C.textDark, mb: 1.25 }}>
            Estamos trabajando para ofrecerte este servicio proximamente.
          </Typography>
          <Button
            variant="contained"
            fullWidth
            onClick={() => setTransferModalOpen(false)}
            sx={{ mt: 1, height: 42, borderRadius: 24, fontFamily: '"Albert Sans", sans-serif' }}
          >
            Entendido
          </Button>
        </DialogContent>
      </Dialog>
      <Snackbar
        open={showAutoFlowToast}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        onClose={(_, reason) => {
          if (reason === 'clickaway') return
          dismissAutoFlowToast()
        }}
        autoHideDuration={null}
        sx={{ mt: 3.5, mr: 3.5 }}
      >
        <Box
          sx={{
            width: 373,
            maxWidth: 'calc(100vw - 32px)',
            bgcolor: '#E0F7E6',
            border: '1px solid #2CA14D',
            borderRadius: 2,
            px: 2,
            py: 2,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 1,
          }}
        >
          <CheckCircleOutlineOutlinedIcon sx={{ color: '#2CA14D', fontSize: 24, mt: 0 }} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', fontWeight: 500, color: '#060735', lineHeight: 1.4, mb: 0.5 }}>
              ¡Registramos tu importación!
            </Typography>
            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', fontWeight: 400, color: '#4A4B6B', lineHeight: 1.4, mb: 1 }}>
              Te estamos redirigiendo a la{' '}
              <Box component="span" sx={{ fontWeight: 700 }}>
                Solicitud de operación
              </Box>
              .
            </Typography>
            <Button
              variant="text"
              disableRipple
              onClick={goToOperationRequestFromAutoflow}
              sx={{
                p: 0,
                minWidth: 0,
                textTransform: 'none',
                fontFamily: '"Albert Sans", sans-serif',
                fontSize: '0.8125rem',
                fontWeight: 500,
                color: C.primary,
                textDecoration: 'underline',
                lineHeight: 1.4,
                '&:hover': {
                  bgcolor: 'transparent',
                  textDecoration: 'underline',
                  color: C.primary,
                },
              }}
            >
              Ir ahora
            </Button>
          </Box>
          <IconButton size="small" onClick={dismissAutoFlowToast} sx={{ color: '#03593A', mt: -0.25, mr: -0.25 }}>
            <CloseIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>
      </Snackbar>
    </Layout>
  )
}
