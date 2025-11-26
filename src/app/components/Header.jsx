"use client";
import React from "react";
import Link from "next/link";
import { useState } from "react";
import { useTheme } from "./colors";

const Header = () => {
  const [close, setClose] = useState(false);
  const { BgColor, setBgColor, current } = useTheme();
  return (
    <header
      className={`flex flex-row fixed w-full  justify-between h-15 mt-3 ${current.text} `}
    >
      <div className="pl-8 flex flex-row gap-5">
        <div
          className={`border rounded-[999px] text-center  pt-1 mt-1 h-10 w-10 ${current.hover} relative `}
        >
          <i
            onClick={() => setClose(true)}
            className={`ri-user-line cursor-pointer  `}
          ></i>
          {close && (
            <div
              className={` absolute h-[445px] w-[400px] ${current.bg} top-15 rounded-4xl `}
            >
              <div className="flex flex-col mt-4 gap-10  items-center ">
                <div className="flex flex-row mt-4 gap-5 ">
                  <div onClick={() => setClose(!close)}>
                    <i
                      className={`ri-close-line  text-2xl cursor-pointer p-1  ${current.hover} rounded-[999px]  `}
                    ></i>
                  </div>
                  <div className="pt-1">UserName82445@gmail.com</div>
                </div>
                <div>
                  <i
                    className={`ri-user-line cursor-pointer p-5 text-3xl rounded-[999px] border `}
                  ></i>
                </div>
                <div className="  bg-linear-to-r from-[#4e9efe] via-[#356cf1] to-[#3284fe]  bg-clip-text text-transparent text-3xl">
                  User,مرحبًا
                </div>
                <div
                  className={`${current.bg} ${current.hover} w-60 h-11 pt-2 cursor-pointer ${current.text} border border-[#5f6365] rounded-4xl `}
                >
                  Google إدارة حسابك على
                </div>
                <div>سياسة الخصوصية | | بنود الخدمة</div>
              </div>
            </div>
          )}
        </div>
        <Link
          href="https://one.google.com/ai?utm_source=gemini&utm_medium=web&utm_campaign=gemini_ail_upsell_zero_state"
          target="_blank"
        >
          <div
            className={` flex flex-row gap-1.5 justify-center text-[12px] font-bold  mt-1 h-10 w-55  ${current.hover} rounded-[10px] ${current.text}   ${current.bg} cursor-pointer`}
          >
            <div className="pt-3  "> google AI plus الترقية الى </div>

            <img src="favicon.ico" alt="" className="" />
          </div>
        </Link>
      </div>
      <Link href="/Main1 ">
        <div className="mr-35  mt-2 text-xl cursor-pointer  "> Gemini</div>
      </Link>
    </header>
  );
};

export default Header;
