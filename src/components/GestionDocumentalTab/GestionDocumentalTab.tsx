import {
  Box,
  Button,
  Checkbox,
  InputAdornment,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import TuneIcon from '@mui/icons-material/Tune'
import FilterListIcon from '@mui/icons-material/FilterList'
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined'
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined'
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined'
import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import { useCallback, useMemo, useState } from 'react'
import { C } from '../../theme'

type DocRow = {
  id: string
  fileName: string
  kind: 'image' | 'pdf'
  category: string
  priority: string
  modifiedLabel: string
}

const INITIAL_DOCS: DocRow[] = [
  {
    id: '1',
    fileName: 'BL Master',
    kind: 'image',
    category: 'BL Master',
    priority: 'Importante',
    modifiedLabel: '22 de agosto',
  },
  {
    id: '2',
    fileName: 'Factura.PDF',
    kind: 'pdf',
    category: 'Factura comercial',
    priority: 'Importante',
    modifiedLabel: '15 de agosto',
  },
]

const FILTER_CHIPS = [
  { key: 'todos' as const, label: 'Todos', count: 15, activeStyle: true },
  { key: 'pendientes' as const, label: 'Pendientes', count: 15 },
  { key: 'criticos' as const, label: 'Críticos', count: 5 },
  { key: 'discrepancias' as const, label: 'Con discrepancias', count: 1 },
  { key: 'ai' as const, label: 'Con extracción AI', count: 4 },
]

function FileTypeIcon({ kind }: { kind: DocRow['kind'] }) {
  if (kind === 'pdf') {
    return (
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: 1,
          bgcolor: '#FFF5F5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <PictureAsPdfOutlinedIcon sx={{ fontSize: 22, color: C.error }} />
      </Box>
    )
  }
  return (
    <Box
      sx={{
        width: 32,
        height: 32,
        borderRadius: 1,
        bgcolor: C.lilaLight,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <InsertDriveFileOutlinedIcon sx={{ fontSize: 22, color: C.primary }} />
    </Box>
  )
}

export default function GestionDocumentalTab() {
  const [search, setSearch] = useState('')
  const [filterKey, setFilterKey] = useState<(typeof FILTER_CHIPS)[number]['key']>('todos')
  const [selected, setSelected] = useState<Set<string>>(() => new Set())

  const filteredDocs = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return INITIAL_DOCS
    return INITIAL_DOCS.filter(
      (d) =>
        d.fileName.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q),
    )
  }, [search])

  const toggleRow = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const docCount = filteredDocs.length

  return (
    <Box sx={{ bgcolor: C.bgWhite, borderRadius: '0 0 8px 8px', p: 3 }}>
      <Stack spacing={3}>
        {/* Title row */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
          <Stack direction="row" alignItems="center" gap={1} flexWrap="wrap">
            <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '1rem', color: C.textDark }}>
              Gestión de documentos
            </Typography>
            <Box
              sx={{
                bgcolor: C.lilaLight,
                px: 1,
                py: 0.5,
                borderRadius: '4px',
                minWidth: 28,
                textAlign: 'center',
              }}
            >
              <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.75rem', color: C.textDark }}>
                {docCount}
              </Typography>
            </Box>
            <Button
              endIcon={<FileDownloadOutlinedIcon sx={{ fontSize: 18 }} />}
              sx={{
                color: C.primary,
                fontFamily: '"Albert Sans", sans-serif',
                fontSize: '0.875rem',
                fontWeight: 500,
                px: 1,
                minWidth: 0,
                '&:hover': { bgcolor: C.lilaLight },
              }}
            >
              Descargar todos
            </Button>
          </Stack>
          <Stack direction="row" alignItems="center" gap={1} flexWrap="wrap">
            <Button
              endIcon={<DescriptionOutlinedIcon sx={{ fontSize: 18 }} />}
              sx={{
                color: C.primary,
                fontFamily: '"Albert Sans", sans-serif',
                fontSize: '0.875rem',
                fontWeight: 500,
                px: 1,
                minWidth: 0,
                '&:hover': { bgcolor: C.lilaLight },
              }}
            >
              Compara documentos
            </Button>
            <Button
              variant="outlined"
              endIcon={<UploadFileOutlinedIcon sx={{ fontSize: 18 }} />}
              sx={{
                borderColor: C.primary,
                color: C.primary,
                height: 32,
                px: 2,
                borderRadius: 24,
                fontFamily: '"Albert Sans", sans-serif',
                fontSize: '0.875rem',
                '&:hover': { borderColor: C.primary, bgcolor: C.lilaLight },
              }}
            >
              Cargar documentos
            </Button>
          </Stack>
        </Stack>

        {/* Search + filtros */}
        <Stack direction="row" alignItems="center" gap={1} flexWrap="wrap">
          <TextField
            size="medium"
            placeholder="Buscar documento..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              width: { xs: '100%', sm: 360 },
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                fontFamily: '"Albert Sans", sans-serif',
                fontSize: '0.875rem',
                bgcolor: C.bgWhite,
              },
            }}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <SearchIcon sx={{ color: C.textMuted, fontSize: 22 }} />
                  </InputAdornment>
                ),
              },
            }}
          />
          <Button
            startIcon={<TuneIcon sx={{ fontSize: 18 }} />}
            endIcon={<FilterListIcon sx={{ fontSize: 18 }} />}
            sx={{
              color: C.primary,
              fontFamily: '"Albert Sans", sans-serif',
              fontSize: '0.875rem',
              fontWeight: 500,
              height: 40,
              px: 1.5,
              '&:hover': { bgcolor: C.lilaLight },
            }}
          >
            Filtros
          </Button>
        </Stack>

        {/* Chips */}
        <Stack direction="row" gap={1} flexWrap="wrap" useFlexGap>
          {FILTER_CHIPS.map((c) => {
            const active = filterKey === c.key
            const isTodos = c.key === 'todos' && active
            return (
              <Box
                key={c.key}
                component="button"
                type="button"
                onClick={() => setFilterKey(c.key)}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  height: 32,
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 50,
                  border: `1px solid ${C.borderMid}`,
                  bgcolor: active ? C.lilaLight : C.bgWhite,
                  cursor: 'pointer',
                  font: 'inherit',
                  '&:hover': { bgcolor: active ? C.lilaHover : C.bgPage },
                }}
              >
                {isTodos && <CheckIcon sx={{ fontSize: 16, color: C.textDark }} />}
                <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.75rem', color: C.textDark }}>
                  {c.label}
                </Typography>
                <Box
                  sx={{
                    bgcolor: active ? C.bgWhite : C.borderMid,
                    px: 0.5,
                    borderRadius: '4px',
                    minWidth: 20,
                    textAlign: 'center',
                  }}
                >
                  <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '0.75rem', color: C.textDark }}>
                    {c.count}
                  </Typography>
                </Box>
                {isTodos && <CloseIcon sx={{ fontSize: 14, color: C.textMuted }} />}
              </Box>
            )
          })}
        </Stack>

        {/* Table */}
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{
            border: `1px solid ${C.borderLight}`,
            borderRadius: 2,
            overflow: 'hidden',
          }}
        >
          <Table size="medium" sx={{ minWidth: 720 }}>
            <TableHead
              sx={{
                '& .MuiTableCell-head': {
                  backgroundColor: `${C.bgWhite} !important`,
                  color: `${C.textDark} !important`,
                  borderBottom: `1px solid ${C.borderMid}`,
                },
              }}
            >
              <TableRow>
                <TableCell padding="checkbox" sx={{ width: 48, bgcolor: C.bgWhite }} />
                <TableCell sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '0.875rem', color: C.textDark, bgcolor: C.bgWhite }}>
                  Documento
                </TableCell>
                <TableCell sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '0.875rem', color: C.textDark, bgcolor: C.bgWhite }}>
                  Categoría
                </TableCell>
                <TableCell sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '0.875rem', color: C.textDark, bgcolor: C.bgWhite }}>
                  <Stack direction="row" alignItems="center" gap={0.25} component="span">
                    Estado
                    <UnfoldMoreIcon sx={{ fontSize: 16, color: C.textMuted }} />
                  </Stack>
                </TableCell>
                <TableCell sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '0.875rem', color: C.textDark, bgcolor: C.bgWhite }}>
                  Prioridad
                </TableCell>
                <TableCell sx={{ fontFamily: '"Albert Sans", sans-serif', fontWeight: 500, fontSize: '0.875rem', color: C.textDark, bgcolor: C.bgWhite }}>
                  Última modificación
                </TableCell>
                <TableCell align="right" sx={{ width: 100, bgcolor: C.bgWhite }} />
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredDocs.map((row) => {
                const isSelected = selected.has(row.id)
                return (
                  <TableRow
                    key={row.id}
                    hover
                    selected={isSelected}
                    sx={{
                      '&.Mui-selected': { bgcolor: `${C.lilaLight} !important` },
                      '&.Mui-selected:hover': { bgcolor: `${C.lilaHover} !important` },
                      '& td': { borderBottom: `1px solid ${C.borderLight}`, py: 1.5, fontSize: '0.875rem' },
                    }}
                  >
                    <TableCell padding="checkbox">
                      <Checkbox
                        checked={isSelected}
                        onChange={() => toggleRow(row.id)}
                        size="small"
                        sx={{ p: 0.5, color: C.textMuted, '&.Mui-checked': { color: C.primary } }}
                      />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" alignItems="center" gap={1}>
                        <FileTypeIcon kind={row.kind} />
                        <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', color: C.textDark, fontSize: '0.875rem' }} noWrap>
                          {row.fileName}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell sx={{ fontFamily: '"Albert Sans", sans-serif', color: C.textDark }}>
                      {row.category}
                    </TableCell>
                    <TableCell>
                      <Box
                        sx={{
                          display: 'inline-flex',
                          bgcolor: C.successBg,
                          px: 1,
                          py: 0.5,
                          borderRadius: '6px',
                        }}
                      >
                        <Typography sx={{ fontFamily: '"Albert Sans", sans-serif', fontSize: '0.75rem', color: C.textDark }}>
                          Cargado
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontFamily: '"Albert Sans", sans-serif', color: C.textDark }}>{row.priority}</TableCell>
                    <TableCell sx={{ fontFamily: '"Albert Sans", sans-serif', color: C.textMid }}>{row.modifiedLabel}</TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        endIcon={<KeyboardArrowDownIcon sx={{ fontSize: 18 }} />}
                        sx={{
                          color: C.primary,
                          fontFamily: '"Albert Sans", sans-serif',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          minWidth: 0,
                          px: 0.5,
                          '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
                        }}
                      >
                        Ver
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>
    </Box>
  )
}
