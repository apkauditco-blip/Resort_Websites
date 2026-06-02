import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 } },
  palette: {
    mode: "light",
    primary: { main: "#2C1810", light: "#5C3D2E", dark: "#150C07", contrastText: "#F5ECD7" },
    secondary: { main: "#B8860B", light: "#D4AF5A", dark: "#8B6508", contrastText: "#1A0F0A" },
    warning: { main: "#C9A84C", light: "#E2C97E", dark: "#9A7A2E", contrastText: "#1A0F0A" },
    background: { default: "#F5ECD7", paper: "#FDFAF4" },
    text: { primary: "#1A0F0A", secondary: "#5C4033", disabled: "#A89880" },
    divider: "#D9C9A8",
  },
  typography: {
    fontFamily: '"Cormorant Garamond", "Playfair Display", "Georgia", serif',
    h1: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 700, fontSize: "3.5rem", lineHeight: 1.1, letterSpacing: "0.02em", color: "#1A0F0A" },
    h2: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600, fontSize: "2.75rem", lineHeight: 1.15, letterSpacing: "0.02em", color: "#1A0F0A" },
    h3: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600, fontSize: "2.1rem", lineHeight: 1.2, color: "#1A0F0A" },
    h4: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600, fontSize: "1.65rem", lineHeight: 1.3, color: "#1A0F0A" },
    h5: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600, fontSize: "1.35rem", lineHeight: 1.4, color: "#1A0F0A" },
    h6: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600, fontSize: "1.1rem", lineHeight: 1.4, color: "#1A0F0A" },
    subtitle1: { fontFamily: '"EB Garamond", serif', fontWeight: 500, fontSize: "1.05rem", lineHeight: 1.6 },
    subtitle2: { fontFamily: '"Montserrat", sans-serif', fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase" },
    body1: { fontFamily: '"EB Garamond", serif', fontWeight: 400, fontSize: "1.05rem", lineHeight: 1.85, color: "#3D2314" },
    body2: { fontFamily: '"EB Garamond", serif', fontWeight: 400, fontSize: "0.95rem", lineHeight: 1.75, color: "#5C4033" },
    button: { fontFamily: '"Montserrat", sans-serif', fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase" },
    caption: { fontFamily: '"Montserrat", sans-serif', fontSize: "0.68rem", letterSpacing: "0.12em", color: "#8B6914" },
  },
  spacing: 8,
  shape: { borderRadius: 0 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 0, padding: "12px 32px", boxShadow: "none", transition: "all 0.25s ease", "&:hover": { transform: "none", boxShadow: "none" } },
        containedPrimary: { backgroundColor: "#2C1810", color: "#F5ECD7", border: "1px solid #2C1810", "&:hover": { backgroundColor: "#150C07", boxShadow: "4px 4px 0px #B8860B" } },
        containedWarning: { backgroundColor: "#C9A84C", color: "#1A0F0A", border: "1px solid #9A7A2E", "&:hover": { backgroundColor: "#B8860B", boxShadow: "4px 4px 0px #2C1810" } },
        outlinedPrimary: { borderColor: "#2C1810", borderWidth: "1.5px", color: "#2C1810", "&:hover": { borderWidth: "1.5px", backgroundColor: "rgba(44,24,16,0.05)", boxShadow: "4px 4px 0px #B8860B" } },
        outlinedSecondary: { borderColor: "#B8860B", borderWidth: "1.5px", color: "#B8860B", "&:hover": { borderWidth: "1.5px", backgroundColor: "rgba(184,134,11,0.05)", boxShadow: "4px 4px 0px #2C1810" } },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 0, backgroundColor: "#FDFAF4", boxShadow: "0 2px 12px rgba(44,24,16,0.06)", border: "1px solid #D9C9A8", transition: "all 0.35s ease", overflow: "hidden", "&:hover": { transform: "translateY(-4px)", boxShadow: "0 12px 32px rgba(44,24,16,0.1), 4px 4px 0 #B8860B", borderColor: "#B8860B" } },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" }, elevation1: { boxShadow: "0 4px 16px rgba(44,24,16,0.06)" }, elevation2: { boxShadow: "0 8px 24px rgba(44,24,16,0.08)" } } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 0, backgroundColor: "#FDFAF4", fontFamily: '"EB Garamond", serif', "& .MuiOutlinedInput-notchedOutline": { borderColor: "#D9C9A8" }, "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#B8860B" }, "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderWidth: "2px", borderColor: "#2C1810" } },
      },
    },
    MuiInputLabel: { styleOverrides: { root: { fontFamily: '"Montserrat", sans-serif', fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#5C4033" } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 0, fontFamily: '"Montserrat", sans-serif', fontSize: "0.65rem", letterSpacing: "0.08em" } } },
    MuiAppBar: { styleOverrides: { root: { boxShadow: "none", backgroundImage: "none" } } },
    MuiDivider: { styleOverrides: { root: { borderColor: "#D9C9A8" } } },
    MuiRating: { styleOverrides: { iconFilled: { color: "#B8860B" }, iconEmpty: { color: "#D9C9A8" } } },
  },
});

export default theme;
