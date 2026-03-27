import {
  Box, Button, Dialog, DialogContent,
  IconButton, Stack, Typography,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined'
import { useCallback, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { C } from '../../theme'

// ─── Types ────────────────────────────────────────────────────────────────────
type Step =
  | 'modal-new'
  | 'modal-docs-upload'
  | 'modal-docs-uploaded'
  | 'modal-invoice-found'

interface UploadedFile { name: string; size: string }
const UPLOADED_FILES_KEY = 'prototype_uploaded_invoice_names'
const IMPORT_VISUAL_STATE_KEY = 'prototype_import_fac_123456_state'
const IMPORT_AUTOFLOW_TO_OPERATION_REQUEST_KEY = 'prototype_import_autoflow_to_operation_request'

// ─── Step 0 – modal-new ──────────────────────────────────────────────────────
function StepNew({ onNext }: { onNext: () => void }) {
  const benefits = [
    'Tu solicitud llega precompletada – solo revisas y confirmas',
    'Seguimiento de tu carga en tiempo real',
    'Alertas de pago y fechas clave',
  ]

  return (
    <Box sx={{ textAlign: 'center', px: 0.5 }}>
      {/* Sparkles icon */}
      <Box
        sx={{
          width: 56, height: 56, borderRadius: '50%',
          bgcolor: C.infoBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          mx: 'auto', mb: 2,
        }}
      >
        <AutoAwesomeIcon sx={{ color: C.infoDark, fontSize: 26 }} />
      </Box>

      <Typography
        sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.5rem', color: C.textDark, mb: 1 }}
      >
        ¡Solicitar un pago ahora es más fácil!
      </Typography>
      <Typography
        sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, mb: 3, lineHeight: 1.5 }}
      >
        Sube tu factura y documento de transporte y nosotros llenamos tu solicitud automáticamente.
      </Typography>

      {/* Benefits */}
      <Stack gap={1.25} mb={3} sx={{ textAlign: 'left' }}>
        {benefits.map((b, i) => (
          <Stack key={i} direction="row" alignItems="center" gap={1.5}
            sx={{ bgcolor: '#F5F6FF', borderRadius: 2, px: 2, py: 1.25 }}>
            <CheckCircleIcon sx={{ color: C.primary, fontSize: 18, flexShrink: 0 }} />
            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid }}>
              {b}
            </Typography>
          </Stack>
        ))}
      </Stack>

      <Button
        variant="contained"
        fullWidth
        endIcon={<span style={{ fontSize: 16 }}>→</span>}
        onClick={onNext}
        sx={{ height: 44, borderRadius: 24, fontSize: '0.9rem' }}
      >
        Crear nueva operación
      </Button>
    </Box>
  )
}

// ─── Step 1 – modal-docs-upload ──────────────────────────────────────────────
function StepDocsUpload({
  files,
  onFilesChange,
  onNext,
}: {
  files: UploadedFile[]
  onFilesChange: (f: UploadedFile[]) => void
  onNext: () => void
}) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const addFiles = useCallback(
    (raw: FileList | null) => {
      if (!raw) return
      const next: UploadedFile[] = Array.from(raw).map((f) => ({
        name: f.name,
        size: f.size > 1024 * 1024
          ? `${(f.size / 1024 / 1024).toFixed(1)} MB`
          : `${Math.max(1, Math.round(f.size / 1024))} KB`,
      }))
      onFilesChange([...files, ...next])
    },
    [files, onFilesChange],
  )

  const isUploaded = files.length > 0

  return (
    <Box sx={{ px: 0.5 }}>
      <Typography
        sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.25rem', color: C.textDark, mb: 1, textAlign: 'center' }}
      >
        ¿Qué importación quieres pagar?
      </Typography>
      <Typography
        sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, mb: 2.5, textAlign: 'center', lineHeight: 1.5 }}
      >
        Sube la factura o proforma y el documento de transporte (BL u otro).
      </Typography>

      {/* Info box */}
      <Stack direction="row" alignItems="flex-start" gap={1.5}
        sx={{ bgcolor: C.infoBg, border: `1px solid ${C.borderMid}`, borderRadius: 2, px: 2, py: 1.5, mb: 2.5 }}>
        <AutoAwesomeIcon sx={{ color: C.infoDark, fontSize: 18, mt: 0.25, flexShrink: 0 }} />
        <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.8125rem', color: C.textMid, lineHeight: 1.5 }}>
          Extraemos los datos y llenamos tu solicitud automáticamente. Solo revisas y confirmas lo que falta.
        </Typography>
      </Stack>

      {/* Upload zone */}
      <Box
        onClick={() => {
          if (inputRef.current) inputRef.current.value = ''
          inputRef.current?.click()
        }}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files) }}
        sx={{
          border: `1.5px dashed ${dragging ? C.primary : C.borderMid}`,
          borderRadius: 2,
          p: 3,
          textAlign: 'center',
          cursor: 'pointer',
          bgcolor: dragging ? C.lilaLight : 'transparent',
          transition: 'all 0.15s',
          mb: 1.5,
          '&:hover': { borderColor: C.primary, bgcolor: C.lilaLight },
        }}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.xml,.png,.jpg"
          style={{ display: 'none' }}
          onChange={(e) => addFiles(e.target.files)}
        />
        <CloudUploadOutlinedIcon sx={{ fontSize: 32, color: C.primary, mb: 1 }} />
        <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid }}>
          Arrástralos a{' '}
          <Box component="span" sx={{ color: C.primary, fontWeight: 500 }}>
            haz clic aquí para subirlos
          </Box>
        </Typography>
      </Box>

      {/* Uploaded files */}
      {files.map((f, i) => (
        <Stack
          key={i}
          direction="row"
          alignItems="center"
          gap={1.5}
          sx={{
            px: 2, py: 1.25, mb: 0.75,
            border: `1px solid ${C.borderLight}`,
            borderRadius: 1.5,
            bgcolor: C.bgWhite,
          }}
        >
          <InsertDriveFileOutlinedIcon sx={{ fontSize: 18, color: C.primary, flexShrink: 0 }} />
          <Typography
            noWrap
            sx={{ flex: 1, fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textDark }}
          >
            {f.name}
          </Typography>
          <Typography sx={{ fontSize: '0.75rem', color: C.textMuted, flexShrink: 0 }}>{f.size}</Typography>
          <IconButton size="small" sx={{ color: C.primary, p: 0.25 }}>
            <FileDownloadOutlinedIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Stack>
      ))}

      <Button
        variant="contained"
        fullWidth
        disabled={!isUploaded}
        onClick={onNext}
        sx={{ mt: 2, height: 44, borderRadius: 24, fontSize: '0.9rem' }}
      >
        Siguiente
      </Button>
    </Box>
  )
}

// ─── Step 3 – modal-invoice-found ─────────────────────────────────────────────
function StepInvoiceFound({ onNext, onNew }: { onNext: () => void; onNew: () => void }) {
  const operationTitle = 'OP #CO:900337026:1:11:PAG'
  const invoiceId = 'FAC-123456'
  const invoiceAmountUsd = 25000
  const financedPct = 30
  const remainingPct = Math.max(0, 70 - financedPct)

  return (
    <Box sx={{ px: 0.5 }}>
      <Typography
        sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 600, fontSize: '1.25rem', color: C.textDark, mb: 1.25, textAlign: 'center' }}
      >
        Ya existe una solicitud de pago para esta factura. ¿Quieres asociarla a la nueva operación?
      </Typography>
      <Typography
        sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, mb: 2.5, textAlign: 'center', lineHeight: 1.5 }}
      >
        Asocia la factura para que la nueva solicitud tenga los campos autocompletados — sin
        afectar las operaciones anteriores.
      </Typography>

      {/* Operation + invoice card */}
      <Box
        sx={{
          border: `1.5px solid #5B6AD0`,
          borderRadius: 2,
          p: 0,
          mb: 3,
          overflow: 'hidden',
          bgcolor: C.bgWhite,
        }}
      >
        <Box sx={{ p: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1rem', color: C.textDark, pr: 1 }}>
              {operationTitle}
            </Typography>
            <IconButton size="small" sx={{ color: C.primary, p: 0.25 }} aria-label="Ver detalle">
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Stack>

          <Stack
            direction="row"
            alignItems="center"
            flexWrap="wrap"
            columnGap={2}
            rowGap={1}
            mb={1.5}
          >
            <Stack direction="row" alignItems="center" gap={0.75} sx={{ flexShrink: 0 }}>
              <InsertDriveFileOutlinedIcon sx={{ fontSize: 16, color: C.primary, flexShrink: 0 }} />
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, whiteSpace: 'nowrap' }}>
                Factura #{invoiceId}
              </Typography>
            </Stack>
            <Stack direction="row" alignItems="center" gap={0.75} sx={{ flexShrink: 0 }}>
              <PersonOutlineIcon sx={{ fontSize: 16, color: C.primary, flexShrink: 0 }} />
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, whiteSpace: 'nowrap' }}>
                Europcell GmbH
              </Typography>
            </Stack>
            <Stack direction="row" alignItems="center" gap={0.75} sx={{ flexShrink: 0 }}>
              <CalendarTodayOutlinedIcon sx={{ fontSize: 15, color: C.primary, flexShrink: 0 }} />
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.875rem', color: C.textMid, whiteSpace: 'nowrap' }}>
                5 marzo 2026
              </Typography>
            </Stack>
          </Stack>

          <Stack direction="row" gap={1} flexWrap="wrap">
            <Box sx={{ flex: 1, minWidth: 130, px: 1.25, py: 1, bgcolor: '#F9FAFC', borderRadius: 1 }}>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.7rem', color: C.textMuted, mb: 0.25 }}>
                Valor de la factura
              </Typography>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.9rem', fontWeight: 600, color: C.textDark }}>
                {invoiceAmountUsd.toLocaleString('en-US')} USD
              </Typography>
            </Box>
            <Box sx={{ flex: 1, minWidth: 130, px: 1.25, py: 1, bgcolor: '#F9FAFC', borderRadius: 1 }}>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.7rem', color: C.textMuted, mb: 0.25 }}>
                Valor financiado
              </Typography>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.9rem', fontWeight: 600, color: C.textDark }}>
                {financedPct}%
              </Typography>
            </Box>
            <Box sx={{ flex: 1, minWidth: 130, px: 1.25, py: 1, bgcolor: '#F9FAFC', borderRadius: 1 }}>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.7rem', color: C.textMuted, mb: 0.25 }}>
                Disponible para nuevo pago
              </Typography>
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.9rem', fontWeight: 600, color: C.primary }}>
                {remainingPct}%
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Box>

      <Button
        variant="contained"
        fullWidth
        onClick={onNext}
        sx={{ mb: 1.5, height: 44, borderRadius: 24, fontSize: '0.9rem' }}
      >
        Asociar y continuar
      </Button>
      <Button
        fullWidth
        onClick={onNew}
        sx={{
          color: C.primary,
          fontFamily: '"Albert Sans", sans-serif',
          fontSize: '0.875rem',
          height: 36,
          '&:hover': { bgcolor: C.lilaLight },
        }}
      >
        Crear nueva
      </Button>
    </Box>
  )
}

// ─── Main modal ───────────────────────────────────────────────────────────────
export default function SolicitarPagoModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('modal-new')
  const [files, setFiles] = useState<UploadedFile[]>([])

  const handleClose = () => {
    setStep('modal-new')
    setFiles([])
    onClose()
  }

  const handleConfirm = (targetState: 1 | 2 | 4) => {
    sessionStorage.setItem(IMPORT_VISUAL_STATE_KEY, String(targetState))
    sessionStorage.setItem(IMPORT_AUTOFLOW_TO_OPERATION_REQUEST_KEY, '1')
    handleClose()
    navigate('/import/FAC-123456')
  }

  const goToUpload = () => setStep('modal-docs-upload')
  const goToUploaded = () => setStep('modal-docs-uploaded')

  const getStoredFileKeys = () => {
    try {
      const raw = sessionStorage.getItem(UPLOADED_FILES_KEY)
      if (!raw) return [] as string[]
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return [] as string[]
    }
  }

  const setStoredFileKeys = (keys: string[]) => {
    try {
      sessionStorage.setItem(UPLOADED_FILES_KEY, JSON.stringify(keys))
    } catch {
      // Best-effort persistence for prototype flow.
    }
  }

  // When files change, advance to step 2 (docs-uploaded) automatically
  const handleFilesChange = (f: UploadedFile[]) => {
    setFiles(f)
    if (f.length > 0 && step === 'modal-docs-upload') {
      setStep('modal-docs-uploaded')
    }
  }

  const handleContinueFromUpload = () => {
    if (files.length === 0) return

    // Use filename as duplicate key for prototype flow.
    const currentKeys = files.map((f) => f.name.trim().toLowerCase())
    const storedKeys = getStoredFileKeys()
    const hasDuplicate = currentKeys.some((k) => storedKeys.includes(k))

    if (hasDuplicate) {
      setStep('modal-invoice-found')
      return
    }

    setStoredFileKeys([...new Set([...storedKeys, ...currentKeys])])
    handleConfirm(1)
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3, maxWidth: 560 } }}
    >
      {/* Close button */}
      <Box sx={{ position: 'absolute', top: 12, right: 12, zIndex: 1 }}>
        <IconButton onClick={handleClose} size="small" sx={{ color: C.primary }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <DialogContent sx={{ pt: 4, pb: 3, px: 4 }}>
        {step === 'modal-new' && <StepNew onNext={goToUpload} />}

        {(step === 'modal-docs-upload' || step === 'modal-docs-uploaded') && (
          <StepDocsUpload
            files={files}
            onFilesChange={handleFilesChange}
            onNext={files.length > 0 ? handleContinueFromUpload : goToUploaded}
          />
        )}

        {step === 'modal-invoice-found' && (
          <StepInvoiceFound onNext={() => handleConfirm(4)} onNew={() => handleConfirm(4)} />
        )}
      </DialogContent>
    </Dialog>
  )
}
