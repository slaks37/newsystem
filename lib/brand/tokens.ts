/**
 * NewSystem Official Brand Tokens & Design System Specification
 */

export const BRAND_TOKENS = {
  name: "NewSystem",
  tagline: "Describe Your Business. Generate Your System. Build It With AI.",
  legacyTagline: "Your Business. Your System. Built with AI.",
  category: "AI-Powered Business System Generator",
  positioning:
    "NewSystem enables anyone to turn their business workflows, requirements, and documents into complete system blueprints and AI-ready build prompts for external AI coding platforms.",
  market:
    "Business owners, operators, and teams across Retail, F&B, Laundry, Manufacturing, Healthcare, Education, Logistics, Services, and custom industries.",
  initialFocus: "Cross-Industry AI Business System Generation",

  colors: {
    navy: {
      DEFAULT: "#0B1730",
      900: "#070F20",
      800: "#0B1730",
      700: "#132347",
      600: "#1D3261",
    },
    blue: {
      DEFAULT: "#005BFF",
      hover: "#004FD6",
      light: "#EBF3FF",
    },
    cyan: {
      DEFAULT: "#12C9F5",
      light: "#E3FAFF",
    },
    indigo: {
      DEFAULT: "#6366F1",
      light: "#EEF2FF",
    },
    background: "#F8FAFC",
    surface: "#FFFFFF",
    primaryText: "#111827",
    secondaryText: "#64748B",
    border: "#E2E8F0",
  },

  assets: {
    logoLightSvg: "/brand/logo-horizontal-light.svg",
    logoDarkSvg: "/brand/logo-horizontal-dark.svg",
    logoMarkSvg: "/brand/logo-mark.svg",
    logoLightPng: "/brand/logo-horizontal-light.png",
    logoDarkPng: "/brand/logo-horizontal-dark.png",
    logoTaglinePng: "/brand/logo-with-tagline.png",
    appIconPng: "/brand/app-icon.png",
    systemArchitecturePng: "/brand/system-architecture.png",
  },
} as const;
