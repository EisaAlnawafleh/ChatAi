"use client";
import React from "react";
import Link from "next/link";
import { useTheme } from "../components/colors";

const Link1 = () => {
const { BgColor, setBgColor, current } = useTheme();

  return (
    <div className={`flex flex-col justify-center items-center mt-20 gap-5 text-center ${current.texts}`}>
      <div className={`text-[36px]`}>الروابط المتاحة للجميع</div>
      <div className={`text-[20px]`}>
        يمكنك مشاركة محادثات بكاملها أو مشاركة أي طلب فردي فيها وردّ Gemini
        عليه. وبعد إجراء ذلك <br />، يمكنك إدارة الروابط المتاحة للجميع التي أنشأتها
        والاطّلاع على تفاصيلها هنا.
      </div>
      <Link href="/Main1">
      
      <div className={` ${current.bg2} ${current.textss} w-35 cursor-pointer  h-10 rounded-2xl flex justify-center items-center`}> Gemini تحدث مع </div>
      </Link>
    </div>
  );
};

export default Link1;
