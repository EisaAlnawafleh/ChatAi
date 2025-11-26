"use client";
import React from "react";
import { useTheme } from "../components/colors";
import { useState } from "react";

const Inf = () => {
  const { BgColor, setBgColor, current } = useTheme();
  const [open, setOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className={`flex flex-col justify-center items-center gap-7`}>
      <div className={` ${current.texts} flex flex-row-reverse gap-1   `}>
        <div className={`pt-2 text-[28px]`}> Gemini تعليمات لـ</div>
        <i
          className={`ri-information-line text-2xl flex mt-3    px-2 py-1  justify-center items-center rounded-[999px]  relative ${current.hover} ${current.text} `}
        ></i>
        <div
          onClick={() => setOpen(!open)}
          className={` w-[72px] cursor-pointer mt-4 mr-100 flex justify-start items-start   h-8 rounded-2xl
          
          ${open ? `${current.bg2}` : "bg-[#444746] border border-[#8e918f]"}
          
          
          `}
        >
          {open ? (
            <i
              className={`ri-check-line text-2xl ml-1 px-1  bg-[#0842a0] rounded-[999px]   `}
            ></i>
          ) : (
            <i className="ri-subtract-line transform translate-x-7  text-2xl ml-1 px-1 bg-[#c4c7c5] text-[#444746] rounded-[999px]"></i>
          )}
        </div>
      </div>
      <div className={`w-130 text-right ml-50 font-bold`}>
        يمكنك مشاركة معلومات حول حياتك وتفضيلاتك للحصول على ردود أكثر ملاءمةً
        لك. ما عليك سوى إضافة المعلومات الجديدة هنا أو الطلب من Gemini تذكُّرها
        أثناء إجراء محادثة معه.
      </div>
      <div className={`flex flex-row gap-10 ml-120`}>
        <div
          className={` h-8 w-[102px] rounded-2xl border ${current.border} flex items-center justify-center  ${current.text2} ${current.hover1} cursor-pointer`}
        >
          عرض الأمثلة{" "}
        </div>
        <div
          onClick={() => open && setShowModal(true)}
          className={` h-8 w-[92px] rounded-2xl justify-center flex items-center ${
            open
              ? `${current.bg2} ${current.textss} cursor-pointer`
              : `${current.bg} cursor-default`
          }  `}
        >
          اضافة +
        </div>
        {showModal && (
          <div className="fixed inset-0 z-50 flex justify-center items-center">
            <div
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            ></div>

            <div className="relative z-50 bg-[#1f1f1f] w-[600px] p-6 rounded-2xl shadow-2xl border border-gray-700">
              <h2 className="text-center text-[23px] font-semibold mb-6 text-white">
                ما هي المعلومات المطلوب من Gemini تذكَّرها؟
              </h2>

              <textarea
                className="w-full h-[180px] bg-transparent border border-gray-600 rounded-xl p-4 text-white placeholder-gray-400 outline-none resize-none"
                placeholder='على سبيل المثال: "أفضل الردود القصيرة والمختصرة"'
              />

              <div className="flex justify-around mt-6">
                <button
                  onClick={() => setShowModal(false)}
                  className="text-blue-400 hover:text-blue-300"
                >
                  إلغاء
                </button>

                <button
                  onClick={() => setShowModal(false)}
                  className="bg-[#303134] px-5 py-2 rounded-xl text-gray-300 hover:bg-[#3a3a3a]"
                >
                  إرسال
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className={`${open ? `` : `opacity-15`}`}>
        ما مِن معلومات طلبت من Gemini حفظها بعد
      </div>
    </div>
  );
};

export default Inf;
