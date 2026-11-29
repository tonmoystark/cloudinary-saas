"use client";

import { Moon, Sun } from "lucide-react";
import React, { useState } from "react";

type ThemeName = "lemonade" | "forest";

const Theme = () => {
  const [theme, setTheme] = useState<ThemeName>("lemonade");

  const toggleTheme = () => {
    const nextTheme: ThemeName = theme === "lemonade" ? "forest" : "lemonade";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "lemonade" ? "Switch to dark theme" : "Switch to light theme"
      }
      title={
        theme === "lemonade" ? "Switch to dark theme" : "Switch to light theme"
      }
      className="btn btn-ghost btn-circle btn-sm"
    >
      {theme === "lemonade" ? (
        <Moon className="h-5 w-5" />
      ) : (
        <Sun className="h-5 w-5" />
      )}
    </button>
  );
};

export default Theme;
