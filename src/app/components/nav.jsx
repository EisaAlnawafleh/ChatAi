"use client";
import Link from "next/link";
import { useState } from "react";
import { useTheme } from "./colors";

const NavSlide = () => {
  const [open, setOpen] = useState(false);
  const [opens, setOpens] = useState(false);
  const [opens1, setOpens1] = useState(false);
  const [meu, setMeu] = useState(false);
  const [sideOpen, setSideOpen] = useState(false);
  const { BgColor, setBgColor, current } = useTheme();

  return (
  <div className={`fixed top-0 right-0`}>
    <nav
      className={` flex  justify-end sticky top-0 ml-auto transition-all duration-300 ease-in-out   h-screen   ${
        current.text
      } ${current.bg}   ${
        open ? "w-[309px] max-w-[309px] " : "w-[73px] m-w-[73px]"
      }`}
    >
      {/* ----------------------------------------------------------------------- */}

      <div className=" flex flex-col justify-between my-10   items-end   ">
        <div className="flex flex-col ">
          <div
            className={`   ${
              open
                ? "flex flex-row justify-between w-75 "
                : " flex flex-row justify-between "
            }     `}
          >
            <div
              className={`group    ${
                open ? "    opacity-100 " : "  opacity-0 pointer-events-none"
              }     `}
            >
              {" "}
              <Link href="/Search">
                <i
                  className={`ri-search-line text-xl hover:border-0   p-4 h-11  hover:rounded-[999px] ${current.hover}   text-[#c4c7c5]`}
                ></i>
              </Link>
            </div>
            {/*  */}
            <div>
              <button onClick={() => setOpen(!open)} className="   ">
                <i
                  className={`mr-4  hover:border-0 p-4 hover:rounded-[999px] ${current.hover}  ri-align-justify  text-xl ${current.text}`}
                ></i>
              </button>
            </div>
          </div>
          <div className="text-right group relative">
            <div className="flex flex-row justify-between">
              <div
                className={`ml-2 mt-10 border py-2 px-3 rounded-[999px] border-[${
                  current.text
                }] ${current.hover}
                ${open ? "opacity-35 " : "opacity-0 pointer-events-none"}
                
                `}
              >
                <Link href="/ChatTest">
                  <i className="ri-chat-4-line    "></i>
                </Link>
              </div>
              <div
                className={`${
                  current.hover
                }  flex flex-row justify-end mr-6 mt-10 ${
                  open
                    ? "rounded-xl cursor-default w-53"
                    : "rounded-[999px]  cursor-default w-10 h-10"
                } `}
              >
                <Link href="/Main1">
                  <div
                    className={`  text-xl font-bold px-3 py-1  ${
                      open ? "opacity-35 " : "opacity-0 pointer-events-none"
                    }`}
                  >
                    محادثة جديدة
                  </div>
                </Link>

                <i className="ri-edit-box-line opacity-35 text-xl pt-1 pr-2"></i>
              </div>
            </div>
          </div>
          {/*  */}
          <div
            className={` justify-end border-0 group   flex flex-row gap-5 rounded-2xl mr-8 mt-3
        ${
          open
            ? `${current.hover}`
            : "hover:bg-none opacity-0 pointer-events-none  "
        }
        
        
        
        `}
          >
            <div className={`  ${current.text}  text-xl cursor-pointer `}>
              <Link href="/explore"> Gems استكشاف</Link>
            </div>

            <i
              className={`ri-diamond-fill ${current.text} text-xl  ${
                open
                  ? ""
                  : ` ${current.hover} border-0 rounded-[50%] py-2 px-3 fixed right-6   `
              }
          
          `}
            ></i>
          </div>
          {/*  */}
        </div>

        {/* ------------------------------------------------------------------------ */}
        <div></div>

        {/* ----------------------------------------------------------------------- */}
        <div
          className={`mr-5 relative  ${
            open
              ? `border-0  ${current.hover}   rounded-2xl justify-between flex flex-row`
              : " pb-3 "
          } `}
        >
          <div
            onClick={() => setMeu(!meu)}
            className={` cursor-pointer   ${
              open
                ? " cursor-pointer pt-3.5 w-50 pl-20 opacity-100 "
                : "opacity-0 pointer-events-none"
            }`}
          >
            {" "}
            الأعدادات و المساعدة
          </div>
          <i
            onClick={() => setMeu(!meu)}
            className={`ri-settings-5-fill  ${current.text} text-xl    ${
              open
                ? "py-3 px-3 "
                : `   ${current.hover} border-0 rounded-[50%] py-3 px-3 ml-50  `
            }
          
          
          
          `}
          ></i>
          {meu && (
            <div>
              <div
                className={`absolute font-bold text-right bottom-3 right-30 rounded-2xl w-[300px] h-[530px] shadow-lg p-3 transition-all duration-300 ${current.text} ${current.bg}`}
              >
                <div className="flex gap-2 flex-col space-y-1 text-sm">
                  <Link
                    href="https://myactivity.google.com/product/gemini?utm_source=gemini"
                    target="_blank"
                  >
                    <div
                      className={` ${current.hover} rounded-xl px-3 text-xl py-2 cursor-pointer flex flex-row gap-5 justify-end`}
                    >
                      النشاط <i className="ri-reset-left-line"></i>
                    </div>
                  </Link>
                  <Link href="/info">
                    <div
                      className={`${current.hover}  rounded-xl px-3 py-2 text-xl cursor-pointer flex flex-row gap-5 justify-end`}
                    >
                      {" "}
                      Gemini تعليمات لـ <i className="ri-user-star-line "></i>
                    </div>
                  </Link>
                  <Link href="app1">
                  <div
                    className={`${current.hover} rounded-xl px-3 py-2 text-xl cursor-pointer flex flex-row gap-5 justify-end`}
                  >
                    {" "}
                    التطبيقات المرتبطة <i className="ri-puzzle-line"></i>
                  </div>
                  
                  </Link>
                  <Link href="/Link1">
                    <div
                      className={`${current.hover} rounded-xl px-3 py-2 text-xl cursor-pointer flex flex-row gap-5 justify-end`}
                    >
                      {" "}
                      الروابط المتاحة للجميع <i className="ri-link"></i>
                    </div>
                  </Link>
                  {/* ---------------------------------------------------------------------- */}
                  <button
                    onClick={() => setOpens(!opens)}
                    className={`${current.hover} rounded-xl relative px-3 py-2  text-xl cursor-pointer flex flex-row gap-5 justify-end`}
                  >
                    <div
                      className={`flex text-right  flex-col  pt-3 pb-3 justify-between text-2xl ${
                        opens
                          ? `opacity-100 absolute right-75  ${current.bg} rounded-2xl h-40 w-[232px]  `
                          : " opacity-0 absolute right-75"
                      }`}
                    >
                      <div
                        onClick={() => setBgColor(0)}
                        className={`${current.hover} rounded-xl cursor-pointer pr-7`}
                      >
                        النظام
                      </div>
                      <div
                        onClick={() => setBgColor(1)}
                        className={`${current.hover} rounded-xl cursor-pointer pr-7`}
                      >
                        {" "}
                        فاتح
                      </div>
                      <div
                        onClick={() => setBgColor(2)}
                        className={`${current.hover} rounded-xl cursor-pointer pr-7`}
                      >
                        داكن
                      </div>
                    </div>
                    <i className="ri-arrow-left-s-fill mr-30"></i>
                    المظهر <i className="ri-sun-line"></i>
                  </button>
                  {/* ----------------------------------------------------------------- */}
                  <hr className="border-[#3a3a3a] my-1" />
                  <div
                    className={`${current.hover} rounded-xl px-3 py-2 text-xl cursor-pointer flex flex-row gap-5 justify-end`}
                  >
                    <Link
                      href="https://one.google.com/ai?utm_source=gemini&utm_medium=web&utm_campaign=gemini_ail_upsell_setting&g1_landing_page=75"
                      target="_blank"
                    >
                      عرض الاشتراكات <i className="ri-folders-line"></i>
                    </Link>
                  </div>
                  <div
                    onClick={() => setSideOpen(true)}
                    className={`${current.hover} rounded-xl px-3 py-2 text-xl cursor-pointer flex flex-row gap-5 justify-end`}
                  >
                
                    إرسال ملاحظات <i className="ri-feedback-line"></i>
                   
                  </div>

                  <hr className="border-[#3a3a3a] my-1" />

                  <button
                    className={`${current.hover} rounded-xl px-3 py-2 relative text-xl cursor-pointer flex flex-row gap-5 justify-end`}
                    onClick={() => setOpens1(!opens1)}
                  >
                    <div
                      className={`${
                        opens1
                          ? `w-40 h-30  absolute right-73 flex flex-col pt-5  top-0  rounded-3xl ${current.bg} `
                          : "hidden"
                      }`}
                    >
                      <div
                        className={`flex flex-row gap-5 justify-center pl-5 py-2 ${current.hover}`}
                      >
                        مركز المساعدة
                        <i className="ri-question-line"></i>
                      </div>
                      <div
                        className={`flex flex-row gap-5 justify-center pl-10 py-2 ${current.hover}`}
                      >
                        <Link
                          href="https://support.google.com/gemini/answer/13594961?visit_id=01763207270697-3781479591751723580&p=privacy_help&rd=1"
                          target="_blank"
                        >
                          الخصوصية
                        </Link>
                        <i className="ri-shield-keyhole-line"></i>
                      </div>
                    </div>
                    <i className="ri-arrow-left-s-fill mr-30"></i>
                    مساعدة <i className="ri-questionnaire-line"></i>
                  </button>

                  <p className="text-xs text-gray-400 mt-2 flex flex-row gap-5  justify-end">
                    📍 عمّان، الأردن
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ----------------------------------------------------------------------- */}
      </div>
       {sideOpen && (
                      <div className="fixed inset-0 z-50 flex">
                        <div
                          onClick={() => setSideOpen(false)}
                          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        ></div>

                        <div
                          className="
                         ml-auto w-[400px] h-full bg-[#1f1f1f] border-l border-gray-700 
                         z-50 p-5 flex flex-col shadow-2xl "
                        >
                          <div className="flex justify-between items-center mb-5 ">
                            <h1 className="text-white text-lg font-semibold">
                              إرسال ملاحظات إلى "Google"
                            </h1>

                            <i
                              onClick={() => setSideOpen(false)}
                              className="ri-close-line text-2xl cursor-pointer text-gray-300 hover:text-white"
                            ></i>
                          </div>

                          <p className="text-gray-300 mb-3 text-left">
                            وصف ملاحظتك (يجب ملء هذا الحقل)
                          </p>

                          <textarea
                            className="w-full h-[120px] bg-transparent border border-gray-600 rounded-xl p-3 text-white placeholder-gray-400 resize-none outline-none"
                            placeholder="يرجى إخبارنا بما يجب أن نعِدّل في هذه الملاحظات..."
                          ></textarea>

                          <div className="flex items-center gap-2 mt-4">
                            <span className="text-gray-300 text-sm flex gap-2">
                              يُرجى عدم إدراج أي معلومات حساسة.
                              <i className="ri-question-line"></i>
                            </span>
                          </div>
                          <div className={`mt-10`}>
                            <div>
                              {" "}
                              ستساعدنا لقطة الشاشة في فهم ملاحظاتك بشكل أفضل.
                            </div>
                            <div
                              className={`flex justify-center mt-10 border py-1 text-blue-400 rounded-[10px]`}
                            >
                              التقاط لقطة شاشة <i class="ri-tv-2-line"></i>
                            </div>
                          </div>
                          <div className="flex items-start gap-2 mt-70 text-right">
                            <input
                              type="checkbox"
                              className="w-4 h-4 mt-1 cursor-pointer accent-blue-500"
                            />
                            <p className="text-gray-300 text-sm leading-5">
                              قد تُرسل إليك رسائل إلكترونية لمشاركة المزيد من
                              المعلومات أو آخر الأخبار.
                            </p>
                          </div>

                          <div className={`text-[12px] mt-5 `}>
                            قد يتم إرسال بعض المعلومات عن الحساب والنظام إلى
                            Google. سيتم استخدام هذه المعلومات لحلّ المشاكل
                            وتحسين خدماتنا، بما يتوافق مع سياسة الخصوصية وبنود
                            الخدمة. وقد نرسل إليك رسالة إلكترونية لتزويدك بمزيد
                            من المعلومات أو لإطلاعك على آخر الأخبار. يمكنك
                            الانتقال إلى صفحة المساعدة القانونية لطلب إجراء
                            تغييرات على المحتوى لأسباب قانونية.
                          </div>
                          <button
                            onClick={() => setSideOpen(false)}
                            className="mt-auto w-20 ml-70 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-xl"
                          >
                            إرسال
                          </button>
                        </div>
                      </div>
                    )}
    </nav></div>
  );
};

export default NavSlide;
