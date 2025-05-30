import React, { ReactNode } from "react";

export const MockThemeContext = React.createContext({
  theme: "light",
  toggleTheme: () => {},
});

export function MockThemeProvider({ children }: { children: ReactNode }) {
  return (
    <MockThemeContext.Provider
      value={{ theme: "light", toggleTheme: jest.fn() }}
    >
      {children}
    </MockThemeContext.Provider>
  );
}
