"use client";
import React from "react";
import { useState } from "react";
import { useTheme } from "../components/colors";

const Search = () => {
  const [text, setText] = useState("");
  const { BgColor, setBgColor, current } = useTheme();
  
  return (
    <div className="flex flex-col  h-auto  items-center w-[90%] mt-20 ">
      <div className={`${current.text} ml-140 mb-2 text-4xl`}>بحث</div>
      <div className="border-[#333738] border w-[600px] h-[46px] rounded-4xl flex justify-end gap-3">
        {" "}
        {text.length > 0 && (
          <i
            className={`ri-close-line  text-xl cursor-pointer ml-2 pl-2 pt-1 mt-1  ${current.hover} rounded-[999px]  w-10 h-9 `}
            onClick={() => setText("")}
          ></i>
        )}
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className=" flex text-right relative outline-0 text-xl w-full "
          type="text"
          placeholder="البحث عن المحادثات   "
        />
        <i className="ri-search-line pr-5 pt-1 text-2xl"></i>
      </div>
      <div className="mt-10 " >
        {text.length === 0 && (
          <div className= {`${current.text}`}>ما مِن سلاسل محادثات حديثة.</div>
        )}
      

        {text.length > 0 && (
         
          <div className= {`${current.text}`}>لم يتم العثور على نتائج</div>
        )}
      </div>
    </div>
  );
};

export default Search;
