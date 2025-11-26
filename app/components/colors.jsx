"use client";
import { createContext, useState, useContext, useEffect } from "react";
import React from "react";
const ThemeContext = createContext();

const Colors = ({ children }) => {
  const [BgColor, setBgColor] = useState(0);
  const themes = [
    {
      bg: "bg-[#282a2c]",
      bg2: "bg-[#a8c7fa]",
      bg4: "bg-black",
      text: "text-[#bcbfbd]",
      texts: "text-white",
      textss: "text-black",
      name: " Dark",
      hover: "hover:bg-[#3a3a3a]",
      bg_1: "bg-white",
      color: "text-black",
      opacity: "opacity-70",
      hover1: "hover:bg-[#262a2f]",
      bg3: "bg-[#1f3760]",
      hover2: "hover:bg-[#2a436c]",
      text2: "text-[#a4c3f5]",
      border: "border-white",
      bg5:"bg-[#1b1c1d]"
    },
    {
      bg5:"bg-[##444746]",
      bg: "bg-[#e9eef6]",
      bg4: "bg-white",
      bg2: "bg-[#1e64d4]",
      text: "text-[#444746]",
      name: " white",
      hover: "hover:bg-[#dce1e9]",
      textss: "text-white",
      bg_1: "bg-black",
      color: "text-white",
      opacity: "opacity-70",
      hover2: "hover:bg-[#c3d8fa]",
      bg3: "bg-[#d3e3fd]",
      hover1: "hover:bg-[#ecf2fc]",
      text2: "text-[#0b57d0]",
      border: "border-black",
    },
    {
      bg4: "bg-black",
      border: "border-white",
      text2: "text-[#a4c3f5]",
      bg: "bg-[#a8c7fa]",
      hover2: "hover:bg-[#2a436c]",
      text: "text-[#bcbfbd]",
      name: " Gray",
      hover: "hover:bg-[#3a3a3a]",
      texts: "text-white",
      bg_1: "bg-white",
      color: "text-black",
      opacity: "opacity-70",
      textss: "text-black",
      bg3: "bg-[#1f3760]",
      hover1: "hover:bg-[#262a2f]",
      bg5:"bg-[#1b1c1d]"
    },
  ];
  const current = themes[BgColor];
  useEffect(() => {
    const bgColors = ["#1b1c1d", "white", "#1b1c1d"];
    const textColors = ["#bcbfbd", "#444746", "#bcbfbd"];

    document.body.style.backgroundColor = bgColors[BgColor];
    document.body.style.color = textColors[BgColor];
  }, [BgColor]);

  return (
    <ThemeContext.Provider value={{ BgColor, setBgColor, current }}>
      {children}
    </ThemeContext.Provider>
  );
};
export const useTheme = () => useContext(ThemeContext);
export default Colors;
