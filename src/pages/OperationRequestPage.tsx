import { Box, Button, Chip, Dialog, DialogContent, Paper, Stack, TextField, Typography } from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined'
import AddIcon from '@mui/icons-material/Add'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined'
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded'
import AutoFixHighOutlinedIcon from '@mui/icons-material/AutoFixHighOutlined'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { C } from '../theme'

const steps = [
  'Facturas de la mercancía',
  'Información financiera',
  'Información operativa',
  'Seguros para tu mercancía',
  'Proveedores y bancos',
]

const IMPORT_VISUAL_STATE_KEY = 'prototype_import_fac_123456_state'

export default function OperationRequestPage() {
  const navigate = useNavigate()
  const { state } = useLocation() as { state?: { importId?: string } }
  const [successOpen, setSuccessOpen] = useState(false)
  const [formValues, setFormValues] = useState({
    divisa: 'USD',
    tipoDocumento: 'Factura',
    numeroFactura: 'JHFF-39403-01',
    valorFactura: '20,000',
    fechaFactura: '22 Nov 2023',
  })

  const initialValues = {
    divisa: 'USD',
    tipoDocumento: 'Factura',
    numeroFactura: 'JHFF-39403-01',
    valorFactura: '20,000',
    fechaFactura: '22 Nov 2023',
  }

  const isAutoField = (key: keyof typeof formValues) => formValues[key] === initialValues[key]
  const importId = state?.importId ?? 'FAC-123456'

  const renderFieldLabel = (label: string, isAuto: boolean) => (
    <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.75}>
      <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: '#060735', fontWeight: 400, lineHeight: 1.4 }}>
        {label}
      </Typography>
      {isAuto && (
        <Chip
          icon={<AutoFixHighOutlinedIcon sx={{ fontSize: 14 }} />}
          label="Auto"
          size="small"
          sx={{
            height: 24,
            borderRadius: '4px',
            bgcolor: '#E6FDFF',
            border: '1px solid #78F7FF',
            color: '#004B81',
            '& .MuiChip-label': { px: 1, fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '0.75rem', lineHeight: 1.4 },
            '& .MuiChip-icon': { color: '#004B81', ml: 0.75 },
          }}
        />
      )}
    </Stack>
  )

  const handleSuccessClose = () => {
    const current = Number.parseInt(window.sessionStorage.getItem(IMPORT_VISUAL_STATE_KEY) ?? '1', 10)
    const nextState = current >= 2 ? 3 : 2
    window.sessionStorage.setItem(IMPORT_VISUAL_STATE_KEY, String(nextState))
    setSuccessOpen(false)
    navigate('/')
  }

  return (
    <Layout>
      <Box sx={{ bgcolor: C.bgPage, minHeight: '100vh' }}>
        <Paper elevation={1} sx={{ borderRadius: 0, px: 6, pt: 2, pb: 1 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" mb={2}>
            <Box>
              <Button
                startIcon={<ArrowBackIosNewIcon sx={{ fontSize: 12 }} />}
                onClick={() => navigate(`/import/${importId}`)}
                sx={{
                  color: C.primary,
                  fontFamily: '"Albert Sans", sans-serif',
                  fontSize: '0.75rem',
                  minWidth: 0,
                  px: 0.5,
                  mb: 0.25,
                  textTransform: 'none',
                }}
              >
                Volver a Factura #{importId}
              </Button>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 700, fontSize: '1.5rem', color: C.primaryDark }}>
                Solicitud de operación
              </Typography>
            </Box>
            <Button
              variant="outlined"
              sx={{
                borderColor: C.primaryDark,
                color: C.primaryDark,
                borderWidth: 2,
                borderRadius: 24,
                fontFamily: '"Albert Sans", sans-serif',
                textTransform: 'none',
                px: 2.5,
              }}
            >
              Guardar y salir
            </Button>
          </Stack>

          <Stack direction="row" spacing={3}>
            {steps.map((label, idx) => (
              <Box key={label} sx={{ flex: 1, pb: 0.75, borderBottom: `2px solid ${idx === 0 ? C.primary : C.borderMid}` }}>
                <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: idx === 0 ? C.textDark : C.textMuted }}>
                  {idx + 1}. {label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Paper>

        <Box sx={{ px: 6, py: 3 }}>
          <Paper elevation={0} sx={{ p: 3.5, borderRadius: 1, border: `1px solid ${C.borderLight}` }}>
            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 700, fontSize: '1.75rem', color: C.textDark, mb: 0.5 }}>
              Facturas de la mercancía
            </Typography>
            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.95rem', color: C.textMid, mb: 3 }}>
              Adjunta las facturas de tu proveedor y la divisa en la que se encuentran.
            </Typography>

            <Box sx={{ width: 220, mb: 4 }}>
              {renderFieldLabel('Divisa *', isAutoField('divisa'))}
              <TextField
                size="small"
                value={formValues.divisa}
                onChange={(e) => setFormValues((prev) => ({ ...prev, divisa: e.target.value }))}
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: isAutoField('divisa') ? '#F1FEFF' : C.bgWhite,
                    borderRadius: 1.5,
                    '& fieldset': { borderColor: isAutoField('divisa') ? '#78F7FF' : C.borderMid },
                  },
                }}
                InputProps={{ endAdornment: <KeyboardArrowDownIcon sx={{ color: '#2128B1' }} /> }}
              />
            </Box>

            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 700, fontSize: '1.5rem', color: C.textDark, mb: 0.5 }}>
              Adjunta las facturas
            </Typography>
            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.95rem', color: C.textMid, mb: 4 }}>
              Selecciona el tipo de documento: factura o proforma, y adjúntalo. Los archivos deben ser en formato PDF y no superar los 16 MB.
            </Typography>

            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 700, fontSize: '1.1rem', color: C.textDark, mb: 2 }}>
              Factura # 1
            </Typography>

            <Box sx={{ width: 300, mb: 3 }}>
              {renderFieldLabel('Tipo de documento*', isAutoField('tipoDocumento'))}
              <TextField
                size="small"
                value={formValues.tipoDocumento}
                onChange={(e) => setFormValues((prev) => ({ ...prev, tipoDocumento: e.target.value }))}
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: isAutoField('tipoDocumento') ? '#F1FEFF' : C.bgWhite,
                    borderRadius: 1.5,
                    '& fieldset': { borderColor: isAutoField('tipoDocumento') ? '#78F7FF' : C.borderMid },
                  },
                }}
                InputProps={{ endAdornment: <KeyboardArrowDownIcon sx={{ color: '#2128B1' }} /> }}
              />
            </Box>

            <Stack direction="row" spacing={3} mb={3}>
              <Box sx={{ width: 300 }}>
                {renderFieldLabel('Número de la factura *', isAutoField('numeroFactura'))}
                <TextField
                  size="small"
                  value={formValues.numeroFactura}
                  onChange={(e) => setFormValues((prev) => ({ ...prev, numeroFactura: e.target.value }))}
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      bgcolor: isAutoField('numeroFactura') ? '#F1FEFF' : C.bgWhite,
                      borderRadius: 1.5,
                      '& fieldset': { borderColor: isAutoField('numeroFactura') ? '#78F7FF' : C.borderMid },
                    },
                  }}
                />
              </Box>
              <Box sx={{ width: 300 }}>
                {renderFieldLabel('Valor de la factura *', isAutoField('valorFactura'))}
                <TextField
                  size="small"
                  value={formValues.valorFactura}
                  onChange={(e) => setFormValues((prev) => ({ ...prev, valorFactura: e.target.value }))}
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      bgcolor: isAutoField('valorFactura') ? '#F1FEFF' : C.bgWhite,
                      borderRadius: 1.5,
                      '& fieldset': { borderColor: isAutoField('valorFactura') ? '#78F7FF' : C.borderMid },
                    },
                  }}
                />
              </Box>
              <Box sx={{ width: 220 }}>
                {renderFieldLabel('Fecha de la factura *', isAutoField('fechaFactura'))}
                <TextField
                  size="small"
                  value={formValues.fechaFactura}
                  onChange={(e) => setFormValues((prev) => ({ ...prev, fechaFactura: e.target.value }))}
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      bgcolor: isAutoField('fechaFactura') ? '#F1FEFF' : C.bgWhite,
                      borderRadius: 1.5,
                      '& fieldset': { borderColor: isAutoField('fechaFactura') ? '#78F7FF' : C.borderMid },
                    },
                  }}
                  InputProps={{ endAdornment: <CalendarTodayOutlinedIcon sx={{ color: '#2128B1', fontSize: 18 }} /> }}
                />
              </Box>
            </Stack>

            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.9rem', color: C.textDark, mb: 1 }}>
              Documento de la factura <Box component="span" sx={{ color: C.error }}>*requerido</Box>
            </Typography>

            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{ border: `1px solid ${C.borderMid}`, borderRadius: 1.5, px: 1.25, py: 1, mb: 3, maxWidth: 980 }}
            >
              <Typography sx={{ flex: 1, fontFamily: '"Albert Sans", sans-serif', color: C.textDark }}>
                Archivo.pdf
              </Typography>
              <VisibilityOutlinedIcon sx={{ color: C.primary, fontSize: 19 }} />
              <FileDownloadOutlinedIcon sx={{ color: C.primary, fontSize: 19 }} />
              <DeleteOutlineOutlinedIcon sx={{ color: C.primary, fontSize: 19 }} />
            </Stack>

            <Button
              variant="outlined"
              startIcon={<AddIcon />}
              sx={{
                borderWidth: 2,
                borderColor: C.primaryDark,
                color: C.primaryDark,
                borderRadius: 20,
                textTransform: 'none',
                fontFamily: '"Albert Sans", sans-serif',
                mb: 5,
              }}
            >
              Agregar factura adicional
            </Button>

            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Button
                startIcon={<ArrowBackIosNewIcon sx={{ fontSize: 14 }} />}
                sx={{ textTransform: 'none', fontFamily: '"Albert Sans", sans-serif', color: C.primary }}
              >
                Atrás
              </Button>
              <Button
                variant="contained"
                onClick={() => setSuccessOpen(true)}
                sx={{ borderRadius: 24, px: 3.5, textTransform: 'none', fontFamily: '"Albert Sans", sans-serif' }}
              >
                Siguiente
              </Button>
            </Stack>
          </Paper>
        </Box>

        <Dialog
          open={successOpen}
          onClose={handleSuccessClose}
          maxWidth="xs"
          fullWidth
          PaperProps={{ sx: { borderRadius: 3 } }}
        >
          <DialogContent sx={{ pt: 4, pb: 3, px: 4, textAlign: 'center' }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                bgcolor: C.warningBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
              }}
            >
              <WarningAmberRoundedIcon sx={{ color: C.warning, fontSize: 32 }} />
            </Box>
            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.25rem', color: C.textDark, mb: 1, lineHeight: 1.4 }}>
              Para esta prueba, asume que ya completaste todos los pasos de la Solicitud de operación
            </Typography>
            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, mb: 3, lineHeight: 1.5 }}>
              Imagina que completaste la solicitud de operación y ya la vas a enviar a revisión de Finkargo
            </Typography>
            <Button
              variant="contained"
              fullWidth
              onClick={handleSuccessClose}
              sx={{ height: 42, borderRadius: 24, fontSize: '0.9rem' }}
            >
              ¡Entiendo! Enviar a revisión
            </Button>
          </DialogContent>
        </Dialog>
      </Box>
    </Layout>
  )
}
