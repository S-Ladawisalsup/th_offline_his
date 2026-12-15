import { createTheme } from '@mui/material/styles'

// MUI dark theme ให้เข้ากับหน้าจอหลัก + ใช้ฟอนต์ Kanit
// ขนาดตัวอักษรของ MUI อิง rem ซึ่งผูกกับขนาดหน้าจอ 4:3 (ดู html ใน index.css)
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#38b2d6' },
    secondary: { main: '#8b90f5' },
    error: { main: '#f2766a' },
    warning: { main: '#f0b64e' },
    background: { default: '#111821', paper: '#18212c' },
    text: { primary: '#e6edf5', secondary: '#8b9bb0' },
    divider: '#263241',
  },
  typography: {
    fontFamily: "'Kanit', system-ui, sans-serif",
    fontWeightRegular: 300,
    button: { textTransform: 'none', fontWeight: 400 },
  },
  shape: { borderRadius: 10 },
})

export default theme
