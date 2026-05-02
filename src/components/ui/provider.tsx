import { ChakraProvider, createSystem, defaultConfig } from "@chakra-ui/react";
import * as React from "react";
import { ColorModeProvider } from "./color-mode";

const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: "#e3f2fd" },
          100: { value: "#bbdefb" },
          200: { value: "#90caf9" },
          300: { value: "#64b5f6" },
          400: { value: "#42a5f5" },
          500: { value: "#1565C0" }, // Custom primary
          600: { value: "#1e88e5" },
          700: { value: "#1976d2" },
          800: { value: "#1565c0" },
          900: { value: "#0d47a1" },
        },
      },
      fonts: {
        body: { value: "'Inter', sans-serif" },
        heading: { value: "'Inter', sans-serif" },
      },
    },
    semanticTokens: {
      colors: {
        primary: { value: "{colors.brand.500}" },
      },
    },
  },
});

export function Provider(props: { children: React.ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <ColorModeProvider>
        {props.children}
      </ColorModeProvider>
    </ChakraProvider>
  );
}
