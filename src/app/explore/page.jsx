"use client";
import React from "react";
import { useTheme } from "../components/colors";
import { useState } from "react";
import Link from "next/link";

const explore = () => {
  const [open, setOpen] = useState(false);
  const [close, setClose] = useState(false);
  const [opens, setOpens] = useState(false);
  const { BgColor, setBgColor, current } = useTheme();
  return (
    <div className={`flex justify-center `}>
      <div className={` ${current.texts} flex flex-col items-end  gap-5`}>
        <div className={` text-[28px]  `}> Gem إدارة</div>
        <div className={`flex flex-col gap-5`}>
          <div className={`flex flex-row justify-between`}>
            <div
              onClick={() => setOpen(!open)}
              className={`text-[#a8c7fa] flex  justify-center items-center  font-bold ${current.hover1} w-30 h-10 rounded-3xl cursor-pointer`}
            >
              {open ? (
                <div>
                  <i className="ri-collapse-vertical-line "></i> عرض محتوى اقل
                </div>
              ) : (
                <div>
                  <i className="ri-expand-vertical-line"></i>عرض المزيد
                </div>
              )}
            </div>
            <div className={`flex justify-center items-center `}>
              Google مُعدّة مسبقًا من قِبل
            </div>
          </div>
          <div className={`flex flex-row-reverse gap-4 `}>
            <Link href="/Gem">
              <div
                className={`w-[200px]  cursor-pointer h-44 ${current.bg} ${current.hover} rounded-2xl  pt-5  flex flex-col gap-4`}
              >
                <div className={`flex flex-row  justify-around gap-10`}>
                  <i className={`ri-more-2-fill     rounded-[999px] `}></i>
                  <div className={`flex flex-row gap-2`}>
                    <div
                      className={`border w-12 h-7 mt-1 font-bold ${current.texts} text-[12px] flex items-center justify-center rounded-xl`}
                    >
                      تجربة
                    </div>
                    <div
                      className={`  w-10 p-1 rounded-[999px] flex justify-center items-center bg-[#00404e] ${current.opacity}`}
                    >
                      <i className="ri-sip-line text-white"></i>
                    </div>
                  </div>
                </div>
                <div className={`flex flex-col text-right pr-4 gap-2 `}>
                  <p className={`font-bold ${current.texts} text-[14px]`}>
                    Women’s World Cup
                  </p>
                  <p className={`${current.text} text-[12px]`}>
                    ‫Gemini مرافقك الموثوق خلال كأس العالم للكريكيت للسيدات.
                  </p>
                </div>
              </div>
            </Link>
            <Link href="/Gem2">
              <div
                className={`w-[200px] cursor-pointer h-44 ${current.bg} ${current.hover} rounded-2xl  pt-5  flex flex-col gap-4`}
              >
                <div className={`flex flex-row  justify-around gap-10`}>
                  <i className={`ri-more-2-fill     rounded-[999px] `}></i>
                  <div className={`flex flex-row gap-2`}>
                    <div
                      className={`border w-12 h-7 mt-1 font-bold ${current.texts} text-[12px] flex items-center justify-center rounded-xl`}
                    >
                      تجربة
                    </div>
                    <div
                      className={`  w-10 p-1 rounded-[999px] flex justify-center items-center bg-[#004144] ${current.opacity}`}
                    >
                      <i className="ri-book-open-line  text-white  "></i>
                    </div>
                  </div>
                </div>
                <div className={`flex flex-col text-right pr-4 gap-2 `}>
                  <p className={`font-bold ${current.texts} text-[14px]`}>
                    Storybook
                  </p>
                  <p className={`${current.text} text-[12px]`}>
                    أنشئ كتاب صور مخصصًا، سواء للأطفال أو البالغين، بناءً على
                    موضوع وعمر اختياري للجمهور
                  </p>
                </div>
              </div>
            </Link>
            <Link href="/Gem3">
              <div
                className={`w-[200px] h-44 cursor-pointer ${current.bg} ${current.hover} rounded-2xl  pt-5  flex flex-col gap-4`}
              >
                <div className={`flex flex-row  justify-around gap-22`}>
                  <i
                    className={`ri-more-2-fill     rounded-[999px]  text-white`}
                  ></i>
                  <div className={`flex flex-row gap-2`}>
                    <div
                      className={` w-10 p-1 rounded-[999px] flex justify-center items-center bg-[#612b00] ${current.opacity}`}
                    >
                      <i className="ri-lightbulb-line text-white"></i>
                    </div>
                  </div>
                </div>
                <div className={`flex flex-col text-right pr-4 gap-2 `}>
                  <p className={`font-bold ${current.texts} text-[14px]`}>
                    مُلهم/ة الأفكار
                  </p>
                  <p className={`${current.text} text-[12px]`}>
                    اعثر على الإلهام بسهولة: احصل على أفكار جديدة للحفلات
                    والهدايا والعمل والمزيد.
                  </p>
                </div>
              </div>
            </Link>
            <Link href="/Gem4">
              <div
                className={`w-[200px] cursor-pointer h-44 ${current.bg} ${current.hover} rounded-2xl  pt-5  flex flex-col gap-4`}
              >
                <div className={`flex flex-row  justify-around gap-22`}>
                  <i className={`ri-more-2-fill     rounded-[999px] `}></i>
                  <div className={`flex flex-row gap-2`}>
                    <div
                      className={`  w-10 p-1 rounded-[999px] flex justify-center items-center bg-[#60263d] ${current.opacity}`}
                    >
                      <i className="ri-briefcase-line text-white"></i>
                    </div>
                  </div>
                </div>
                <div className={`flex flex-col text-right pr-4 gap-2 `}>
                  <p className={`font-bold ${current.texts} text-[14px]`}>
                    مُرشِد/ة مهني/ة
                  </p>
                  <p className={`${current.text} text-[12px]`}>
                    أطلق العنان لإمكاناتك المهنية: احصل على خطة مفصّلة لتطوير
                    مهاراتك وتحقيق أهدافك المهنية.
                  </p>
                </div>
              </div>
            </Link>
          </div>

          <div
            className={`flex flex-row-reverse gap-4   ${open ? "" : "hidden"}`}
          >
            <Link href="Gem5">
              <div
                className={`w-[200px] cursor-pointer h-44 ${current.bg} ${current.hover} rounded-2xl  pt-5  flex flex-col gap-4`}
              >
                <div className={`flex flex-row  justify-around gap-22`}>
                  <i className={`ri-more-2-fill     rounded-[999px] `}></i>
                  <div className={`flex flex-row gap-2`}>
                    <div
                      className={`  w-10 p-1 rounded-[999px] flex justify-center items-center bg-[#00404e] ${current.opacity}`}
                    >
                      <i className="ri-code-line text-white"></i>
                    </div>
                  </div>
                </div>
                <div className={`flex flex-col text-right pr-4 gap-2 `}>
                  <p className={`font-bold ${current.texts} text-[14px]`}>
                    خبير/ة البرمجة
                  </p>
                  <p className={`${current.text} text-[12px]`}>
                    حسِّن مهاراتك في الترميز: احصل على المساعدة التي تحتاجها
                    لتطوير مشاريعك والتعلّم أثناء العمل عليها.
                  </p>
                </div>
              </div>
            </Link>
            <Link href="Gem6">
              <div
                className={`w-[200px] cursor-pointer h-44 ${current.bg} ${current.hover} rounded-2xl  pt-5  flex flex-col gap-4`}
              >
                <div className={`flex flex-row  justify-around gap-22`}>
                  <i className={`ri-more-2-fill     rounded-[999px] `}></i>
                  <div className={`flex flex-row gap-2`}>
                    <div
                      className={`  w-10 p-1 rounded-[999px] flex justify-center items-center bg-[#003d64] ${current.opacity}`}
                    >
                      <i className="ri-book-marked-line text-white"></i>
                    </div>
                  </div>
                </div>
                <div className={`flex flex-col text-right pr-4 gap-2 `}>
                  <p className={`font-bold ${current.texts} text-[14px]`}>
                    مدرّب/ة تعليمي/ة
                  </p>
                  <p className={`${current.text} text-[12px]`}>
                    أتريد تعلّم موضوع جديد وتطبيقه؟ أنا هنا لمساعدتك على البدء.{" "}
                  </p>
                </div>
              </div>
            </Link>
            <Link href="Gem7">
              <div
                className={`w-[200px] cursor-pointer h-44 ${current.bg} ${current.hover} rounded-2xl  pt-5  flex flex-col gap-4`}
              >
                <div className={`flex flex-row  justify-around gap-22`}>
                  <i className={`ri-more-2-fill     rounded-[999px] `}></i>
                  <div className={`flex flex-row gap-2`}>
                    <div
                      className={`  w-10 p-1 rounded-[999px] flex justify-center items-center bg-[#55226e] ${current.opacity} `}
                    >
                      <i className={`ri-edit-box-line text-white `}></i>
                    </div>
                  </div>
                </div>
                <div className={`flex flex-col text-right pr-4 gap-2 `}>
                  <p className={`font-bold ${current.texts} text-[14px]`}>
                    محرّر/ة لغوي/ة
                  </p>
                  <p className={`${current.text} text-[12px]`}>
                    حسّن مهاراتك الكتابية: احصل على ملاحظات واضحة وبنّاءة حول
                    القواعد النحوية والبنيَة اللغوية.
                  </p>
                </div>
              </div>
            </Link>
          </div>
          {/*  */}
        </div>
        <div className={`flex flex-row-reverse justify-between w-full  `}>
          <div>
            <div className={`flex flex-row gap-5 justify-between`}>
              <i
                onClick={() => {
                  setOpens(!opens);
                  if (!opens) setClose(false);
                }}
                className={`ri-information-line text-2xl flex  px-2 py-1  justify-center items-center rounded-[999px] gap-5 relative ${current.hover} `}
              ></i>
              <div className={`pt-2`}> ‫Gems التي أنشأتُها</div>
            </div>
            <div
              className={` ${
                opens ? "" : "hidden"
              } absolute w-[312px] h-[132px] ${close ? "hidden" : ""} ${
                current.bg3
              } ${
                current.texts
              }  text-right p-3 justify-end items-end flex flex-col gap-2 rounded-3xl`}
            >
              يتم حفظ الـ Gems التي تشاركها في مجلد Gemini Gems في Google Drive.
              وتتم حمايتها من خلال أذونات
              <div
                onClick={() => setClose(!close)}
                className={` cursor-pointer  w-20 justify-center items-center  flex rounded-2xl h-7 ${current.hover2} `}
              >
                حسنا
              </div>
            </div>
          </div>
          <div
            className={` ${current.bg2} w-30 h-9 mt-1 rounded-2xl justify-center items-center flex ${current.textss} cursor-pointer hover:opacity-70 `}
          >
            {" "}
            جديد Gem +{" "}
          </div>
        </div>
        <div
          className={`w-full h-[84px] rounded-2xl flex justify-center gap-5 items-center ${current.bg}`}
        >
          {" "}
          عند إنشاء Gems، يمكنك العثور عليها هنا{" "}
          <i className={`ri-diamond-line  text-3xl`}></i>
        </div>
      </div>
    </div>
  );
};

export default explore;
