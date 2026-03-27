import {
  Box, Button, Chip, Paper, Stack,
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Tab, Tabs, Typography,
} from '@mui/material'
import CalculateOutlinedIcon from '@mui/icons-material/CalculateOutlined'
import AddIcon from '@mui/icons-material/Add'
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import SolicitarPagoModal from '../components/modals/SolicitarPagoModal'
import { C } from '../theme'

// ─── Balance cards ────────────────────────────────────────────────────────────
const BALANCE_CARDS = [
  { label: 'Aprobado',                value: '$ 370,000 USD', icon: '📄' },
  { label: 'Disponible',              value: '$ 43,272.5 USD', icon: '👜', chevron: true },
  { label: 'Utilizado',               value: '$ 326,727.51 USD', icon: '🤲' },
  { label: 'Pendiente por desembolsar', value: '$ 0 USD', icon: '⬆️', chevron: true },
]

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
]

const TAB_ITEMS = [
  { label: 'Todas', count: 5 },
  { label: 'Aprobadas', count: 2 },
  { label: 'Desembolsadas', count: 3 },
  { label: 'Borradores', count: 0 },
]

// ─── Component ────────────────────────────────────────────────────────────────
export default function OperationsDashboard() {
  const navigate = useNavigate()
  const [tab, setTab] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <Layout>
      <Box sx={{ px: 4, py: 3, maxWidth: 1200, mx: 'auto' }}>
        {/* Title */}
        <Typography
          sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.5rem', color: C.textDark, mb: 2 }}
        >
          Operaciones
        </Typography>

        <Stack direction="row" gap={1.5} mb={3} flexWrap="wrap">
          {BALANCE_CARDS.map((card) => (
            <Paper
              key={card.label}
              elevation={0}
              sx={{
                flex: 1, minWidth: 200,
                border: `1px solid ${C.borderLight}`,
                borderRadius: 2, p: 2,
                display: 'flex', flexDirection: 'column', gap: 0.75,
              }}
            >
              <Stack direction="row" alignItems="center" gap={1}>
                <Typography sx={{ fontSize: '1.125rem' }}>{card.icon}</Typography>
                <Typography
                  sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '1rem', color: C.textMuted }}
                >
                  {card.label}
                </Typography>
                {card.chevron && (
                  <Box sx={{ ml: 0.5, color: C.textMuted, fontSize: 16 }}>⌄</Box>
                )}
              </Stack>
              <Typography
                sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1rem', color: C.textDark }}
              >
                {card.value}
              </Typography>
            </Paper>
          ))}
        </Stack>

        {/* Tabs + toolbar */}
        <Box sx={{ borderBottom: `1px solid ${C.borderLight}`, mb: 0 }}>
          <Tabs value={tab} onChange={(_, v) => setTab(v)}>
            {TAB_ITEMS.map((t) => (
              <Tab
                key={t.label}
                label={
                  <Stack direction="row" alignItems="center" gap={0.75}>
                    <span>{t.label}</span>
                    <Box
                      sx={{
                        minWidth: 20, height: 20, borderRadius: 10,
                        bgcolor: tab === TAB_ITEMS.indexOf(t) ? C.lilaLight : '#F3F3F8',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        px: 0.75,
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: '"Albert Sans", sans-serif',
                          fontSize: '0.7rem', fontWeight: 500,
                          color: tab === TAB_ITEMS.indexOf(t) ? C.primary : C.textMuted,
                        }}
                      >
                        {t.count}
                      </Typography>
                    </Box>
                  </Stack>
                }
              />
            ))}
          </Tabs>
        </Box>

        {/* Table section */}
        <Box sx={{ mt: 2.5, mb: 1 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
            <Typography
              sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.25rem', color: C.textDark }}
            >
              Todas las operaciones
            </Typography>
            <Stack direction="row" alignItems="center" gap={1.5}>
              <Button
                startIcon={<CalculateOutlinedIcon sx={{ fontSize: 18 }} />}
                sx={{
                  color: C.primary, fontFamily: '"Albert Sans", sans-serif',
                  fontSize: '0.875rem', fontWeight: 500,
                  height: 32, px: 1.5,
                  '&:hover': { bgcolor: C.lilaLight },
                }}
              >
                Cotizar operación
              </Button>
              <Button
                variant="contained"
                startIcon={<AddIcon sx={{ fontSize: 16 }} />}
                onClick={() => setModalOpen(true)}
                sx={{ height: 32, px: 2, fontSize: '0.875rem', borderRadius: 24 }}
              >
                Nueva operación
              </Button>
            </Stack>
          </Stack>

          <TableContainer
            component={Paper}
            elevation={0}
            sx={{ border: `1px solid ${C.borderLight}`, borderRadius: 2, overflow: 'hidden' }}
          >
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 32, px: 1 }}>
                    <CheckBoxOutlineBlankIcon sx={{ fontSize: 16, color: C.textMuted, display: 'block' }} />
                  </TableCell>
                  {['Nº operación', 'Nº factura', 'Creado', 'Total', 'Proveedor', 'Importación', 'Puerto origen', 'Puerto destino', 'Estado', ''].map((h) => (
                    <TableCell key={h}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {ROWS.map((row) => (
                  <TableRow
                    key={row.id}
                    onClick={() => navigate(`/import/${row.id}`)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell sx={{ px: 1 }}>
                      <CheckBoxOutlineBlankIcon sx={{ fontSize: 16, color: C.borderMid, display: 'block' }} />
                    </TableCell>
                    <TableCell sx={{ color: C.textDark, fontWeight: 400 }}>{row.nOp}</TableCell>
                    <TableCell sx={{ color: C.textDark }}>{row.nFac}</TableCell>
                    <TableCell>{row.creado}</TableCell>
                    <TableCell sx={{ color: C.textDark }}>{row.total}</TableCell>
                    <TableCell>{row.proveedor}</TableCell>
                    <TableCell>
                      <Typography
                        sx={{
                          fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem',
                          color: C.primary, cursor: 'pointer', fontWeight: 500,
                          textDecoration: 'underline',
                          textDecorationColor: `${C.primary}60`,
                        }}
                      >
                        {row.importacion}
                      </Typography>
                    </TableCell>
                    <TableCell>{row.puertoOrigen}</TableCell>
                    <TableCell>{row.puertoDestino}</TableCell>
                    <TableCell>
                      <Chip
                        label={row.status}
                        size="small"
                        sx={{
                          bgcolor: row.statusBg,
                          color: row.statusColor,
                          fontWeight: 600,
                          fontSize: '0.72rem',
                          height: 22,
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ px: 1 }}>
                      <MoreVertIcon sx={{ fontSize: 18, color: C.textMuted }} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Box>

      <SolicitarPagoModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </Layout>
  )
}
