import { Badge, Box, Divider, IconButton, Stack, Typography } from '@mui/material'
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import { C } from '../theme'

export default function TopBar() {
  return (
    <Box
      component="header"
      sx={{
        height: 48,
        bgcolor: C.bgWhite,
        borderBottom: `1px solid ${C.borderLight}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        px: 3,
        gap: 2,
        flexShrink: 0,
      }}
    >
      {/* Bell with badge */}
      <IconButton size="small" sx={{ p: 0.5 }}>
        <Badge
          badgeContent="4"
          sx={{
            '& .MuiBadge-badge': {
              bgcolor: C.error,
              color: '#fff',
              fontSize: '0.6rem',
              minWidth: 14,
              height: 14,
              fontFamily: '"Albert Sans", sans-serif',
              fontWeight: 600,
            },
          }}
        >
          <NotificationsNoneIcon sx={{ fontSize: 22, color: C.textDark }} />
        </Badge>
      </IconButton>

      <Divider orientation="vertical" flexItem sx={{ borderColor: C.borderMid, my: 0.75 }} />

      {/* Company name */}
      <Stack direction="row" alignItems="center" gap={0.5} sx={{ cursor: 'pointer' }}>
        <Typography
          sx={{
            fontFamily: '"Albert Sans", sans-serif',
            fontSize: '0.875rem',
            fontWeight: 400,
            color: C.textDark,
          }}
        >
          Nombre Empresa
        </Typography>
        <KeyboardArrowDownIcon sx={{ fontSize: 18, color: C.textDark }} />
      </Stack>
    </Box>
  )
}
