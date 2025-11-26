"use client";
import React from "react";
import Link from "next/link";
import { useTheme } from "../components/colors";

import { useState, useRef } from "react";

const Gem3 = () => {
  const [open, setOpen] = useState(false);
  const [opens, setOpens] = useState(false);
  const [openss, setOpenss] = useState(false);
  const [mic, setMic] = useState(false);
  const textareaRef = useRef(null);
  const [text, setText] = useState("");
  const [version, setVersion] = useState("2.5 Flach");
  const [selected, setSelected] = useState("2.5 Flach");
  const { BgColor, setBgColor, current } = useTheme();
  const handleInput = () => {
    const textarea = textareaRef.current;
    textarea.style.height = "auto";
    textarea.style.height = textarea.scrollHeight + "px";
  };

  return (
    <div>
      <main
        className={`flex flex-col gap-[49px] ${current.text}  items-center flex-wrap mt-20 mr-40`}
      >
        <div className="  flex flex-col gap-5 text-right">
          <div
            className={`  w-[62px] h-[62px]  flex justify-center items-center  rounded-[999px]  ml-130 bg-[#612b00]  ${current.opacity}`}
          >
               <i className="ri-lightbulb-line text-4xl text-[#ec8c4c]"></i>
          </div>
          <div>
            <div className={`text-[30px] font-bold mr-30 `}> مُلهم/ة الأفكار</div>
            <div className="text-xl">
              <div className="text-[14px]">
                اعثر على الإلهام بسهولة: احصل على أفكار جديدة للحفلات والهدايا
                والعمل والمزيد.
              </div>
            </div>
          </div>
          <div className={`flex flex-row-reverse font-semibold  gap-5`}>
            <div
              className={`w-[170px]  cursor-pointer pr-2 h-44 ${current.bg} ${current.hover} rounded-2xl  pt-5  flex flex-col gap-4`}
            >
              أفكار لهدايا سعرها معقول ومبتكرة لعيد ميلاد صديقي.
            </div>
            <div
              className={`w-[170px]  cursor-pointer pr-2 h-44 ${current.bg} ${current.hover} rounded-2xl  pt-5  flex flex-col gap-4`}
            >
              كيف أزيّن المكتب ليبدو أكثر دفئًا وراحة مع الحفاظ على مظهر
              احترافي؟{" "}
            </div>
            <div
              className={`w-[170px]   cursor-pointer pr-2 h-44 ${current.bg} ${current.hover} rounded-2xl  pt-5  flex flex-col gap-4`}
            >
              ساعدني في التخطيط لعزومة عائلية كبيرة سأقيمها في منزلي.{" "}
            </div>
            <div
              className={`w-[170px]   cursor-pointer pr-2 h-44 ${current.bg} ${current.hover} rounded-2xl  pt-5  flex flex-col gap-4`}
            >
              هل لديك أفكار لنزهة في الهواء الطلق سيستمتع بها الأطفال؟{" "}
            </div>
          </div>
        </div>
        <div
          className={`w-[758px] h-auto pb-7 rounded-4xl border-[#444746]  shadow-sm  shadow-[#444746] border flex flex-col gap-4 `}
        >
          <textarea
            value={text}
            ref={textareaRef}
            onChange={(a) => setText(a.target.value)}
            onInput={handleInput}
            placeholder="Gemini اسأل "
            className={` text-end pt-3 pr-5 pl-5 resize-none ${current.text} mt-3 outline-none   row-1 overflow-hidden h-auto w-[758px] rounded-t-4xl `}
          ></textarea>
          <div className={` ${current.text} flex flex-row justify-between`}>
            <div className="pl-4 flex flex-row gap-5">
              <div onClick={() => setMic(!mic)} className="relative group">
                {text.length == 0 && (
                  <div>
                    {" "}
                    {mic ? (
                      <i
                        className={`ri-mic-line ${current.hover}  p-2 rounded-2xl`}
                      ></i>
                    ) : (
                      <i
                        className={`ri-mic-off-line ${current.bg}  p-2 rounded-2xl`}
                      ></i>
                    )}
                    <div
                      className={`absolute w-30 text-center right-4  top-7 h-6 rounded-md  hidden group-hover:block ${current.bg} ${current.text}`}
                    >
                      استخدم الميكروفون
                    </div>
                  </div>
                )}
                {text.length > 0 && (
                  <div>
                    <i
                      className={`ri-send-plane-2-line p-2 ${current.bg} rounded-2xl`}
                    ></i>
                    <div
                      className={`absolute w-30 text-center right-4  top-7 h-6 rounded-md  hidden group-hover:block ${current.bg} ${current.text}`}
                    >
                      ارسال
                    </div>
                  </div>
                )}
              </div>
              <div className="relative">
                <i
                  onClick={() => setOpen(!open)}
                  className={`ri-arrow-down-s-line  cursor-pointer ${current.hover}  p-2 pr-4 rounded-2xl `}
                >
                  {version}
                </i>

                <div className={`absolute bottom-10 right-4`}>
                  <div
                    className={`${
                      current.text
                    }  rounded-2xl h-[250px] w-[320px] justify-around text-right flex  flex-col  py-2  ${
                      open ? "block" : "hidden"
                    }  ${current.bg}`}
                  >
                    <div className=" pr-5 font-bold ">
                      يمكنك اختيار النموذج الذي يناسبك
                    </div>
                    <div
                      onClick={() => {
                        setVersion("2.5 Flash");
                        setSelected("2.5 Flash");
                        setOpen(false);
                      }}
                      className={` ${current.hover} py-3 pr-5 cursor-pointer`}
                    >
                      <div className="font-bold ">مساعدة شاملة سريعة</div>
                      <div>2.5 Flash</div>
                      {selected === "2.5 Flash" && (
                        <i
                          className={`ri-check-line ${current.textss} text-xl absolute rounded-[999px] py-1 px-2 bg-[#a8c7fa] left-7 top-15`}
                        ></i>
                      )}
                    </div>
                    <div
                      onClick={() => {
                        setVersion("2.5 pro");
                        setSelected("2.5 pro");
                        setOpen(false);
                      }}
                      className={` ${current.hover} py-3 pr-5 cursor-pointer`}
                    >
                      <div className="font-bold ">
                        الاستدلال و الرياضيات و الترميز
                      </div>

                      <div>2.5 pro</div>
                      {selected === "2.5 pro" && (
                        <i
                          className={`ri-check-line ${current.textss} text-xl absolute rounded-[999px] py-1 px-2 bg-[#a8c7fa] left-7 top-33`}
                        ></i>
                      )}
                    </div>

                    <div className=" pr-5 flex flex-row justify-between ">
                      <div
                        className={`ml-5 mt-1 px-4 pt-3 pb-2 rounded-2xl ${current.hover} cursor-pointer font-bold text-[#a2bfef]`}
                      >
                        <Link
                          href="https://one.google.com/ai?utm_source=gemini&utm_medium=web&utm_campaign=mode_switcher&g1_landing_page=75"
                          target="_blank"
                        >
                          {" "}
                          ترقية
                        </Link>
                      </div>
                      <div className="flex flex-col">
                        <div className="font-bold">
                          {" "}
                          Google AI Plus الترقية إلى{" "}
                        </div>
                        <div> Pro يتيح لك ميزات محدّدة من</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pr-5 flex flex-row gap-5 relative">
               <div
                onClick={() => setOpens(!opens)}
                className="cursor-pointer ]  "
              >
                <div className={`${current.hover} px-3   rounded-2xl`}>
                  الأدوات <i className="ri-arrow-left-right-fill"></i>
                </div>

                <div className={`absolute  right-20 top-7`}>
                  <div
                    className={`${
                      current.text
                    } rounded-2xl h-[200px] w-[320px] py-3 gap-1 text-right flex  flex-col   ${
                      opens ? "block" : "hidden"
                    }  ${current.bg}`}
                  >
                    <div
                      className={` flex flex-row pr-5 gap-5 py-2  font-bold justify-end ${current.hover} cursor-pointer `}
                    >
                      <div>Deep research</div>
                      <div>
                        <i className="ri-search-ai-2-line"></i>
                      </div>
                    </div>
                    <div
                      className={` ${current.hover} py-2 pr-5 cursor-pointer flex flex-row gap-5 justify-end`}
                    >
                      <div className="font-bold ">imagen صور باستخدام </div>
                      <div>
                        <i className="ri-multi-image-line"></i>
                      </div>
                    </div>
                    <div
                      className={` ${current.hover}] py-2 pr-5 cursor-pointer flex flex-row gap-5 justify-end`}
                    >
                      <div className="font-bold ">canvas</div>
                      <div>
                        <i className="ri-multi-image-fill"></i>
                      </div>
                    </div>

                    <div
                      className={` pr-5 ${current.hover} py-2 cursor-pointer flex flex-row gap-5 justify-end`}
                    >
                      <div className="font-bold">التعلم الموجه</div>
                      <div>
                        {" "}
                        <i className="ri-book-open-line"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative group">
                <i
                  onClick={() => setOpenss(!openss)}
                  className={`ri-add-fill   ${current.hover}  p-2  rounded-2xl`}
                ></i>
                <div
                  className={`absolute w-25 text-center  top-10  h-6 rounded-md hidden group-hover:block ${current.bg} ${current.text}`}
                >
                  إضافة ملفات
                </div>
                <div
                  className={` absolute ${current.text} font-bold ${
                    current.bg
                  } w-[250px] h-26 bottom-8 right-2 rounded-2xl flex flex-col pt-2 cursor-pointer ${
                    openss ? "block" : "hidden"
                  }`}
                >
                  <div
                    className={`flex flex-row gap-10 justify-end pr-5 ${current.hover} py-2 `}
                  >
                    <div>
                      <label htmlFor="upload" className="cursor-pointer">
                        تحميل ملفات
                      </label>

                      <input id="upload" type="file" className="hidden" />
                    </div>

                    <div>
                      <i className="ri-link-m"></i>
                    </div>
                  </div>
                  <div
                    className={`flex flex-row gap-10 justify-end pr-5 ${current.hover} py-2 `}
                  >
                    <div>drive اضافة ملفات من </div>
                    <div>
                      <i className="ri-drive-line"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Gem3;
