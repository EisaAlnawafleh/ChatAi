"use client";

import React from "react";
import { useTheme } from "../components/colors";
import { useState } from "react";
import { useEffect } from "react";
import Link from "next/link";

const App = () => {
  const { BgColor, setBgColor, current } = useTheme();
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const data = [
    {
      text: "كل ما يهمّك في مكان واحد مع Gemini وتطبيقاتك المفضّلة",

      color: `${current.texts}`,

      text1:
        "بدلاً من فتح عدد كبير من علامات التبويب، يمكنك جمع كل المعلومات المطلوبة في محادثة واحدة. أصبح بإمكان Gemini الآن الوصول إلى معلومات من مصادر جديدة، مثل خرائط Google وYouTube و رحلات جوية من Google والفنادق على Google لمساعدتك على تنفيذ أفكارك بسرعة وسهولة أكبر.",
    },
    {
      text: "الاستفادة من إمكانات Gemini المذهلة",
      text1:
        "يمكنك البحث عن الرسائل الإلكترونية والمستندات وملفات PDF وتلخيصها والحصول على إجابات سريعة منها. يمكنك مثلاً إدخال الطلب:ابحث في Gmail عن معلومات حول حجوزات الجولة في الحرم الجامعي التي أجريناها مؤخرًا ولخِّصها في جدول مع التواريخ والأوقات",
      color: `${current.texts}`,
      button: "المزيد من المعلومات",
    },

    {
      text: "أنت مَن يحدّد التطبيقات التي يمكن أن يتواصل معها Gemini",
      text1:
        "يشارك Gemini مع التطبيقات المرتبطة معلومات مثل موقعك الجغرافي لتقديم الرد الأكثر صلة بطلبك ولكن أنت مَن يختار التطبيقات التي سيتم ربطها بـ Gemini.",
      color: `${current.texts}`,
      button: "المزيد من المعلومات",
    },
    {
      text: "محادثة واحدة، تطبيقات كثيرة",
      text1:
        "يستطيع Gemini تلقائيًا اختيار تطبيق مرتبط واحد أو أكثر يساعده في الردّ عليك حسب مجرى محادثاتك معه.",
      color: `${current.texts}`,
    },
  ];
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % data.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [data.length]);

  const next = () => {
    setIndex((prev) => (prev + 1) % data.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + data.length) % data.length);
  };

  return (
    <div className={`flex flex-col justify-center items-center`}>
      <div
        className={`w-[832px] h-[390px] group relative items-end ${current.bg} rounded-4xl text-right p-10 flex flex-col gap-5 ${data[index].color}`}
      >
        <div
          className={` flex justify-center items-center text-2xl text-red-400 w-10 h-10 rounded-[999px] border `}
        >
          <i class="ri-gemini-line"></i>
        </div>
        <div className={`text-[36px]`}> {data[index].text}</div>
        <div className={`text-[18px] ${current.text}`}>{data[index].text1}</div>

        {data[index].button && (
          <div
            className={`w-40  h-10 flex justify-center items-center  
      ${current.bg2} ${current.textss} rounded-3xl`}
          >
            <Link
              href="https://support.google.com/gemini/answer/15229592?visit_id=638993218756515401-2913542907&p=lm_ws_ext&rd=1"
              target="_blank"
            >
              {data[index].button}
            </Link>
          </div>
        )}
        <i
          onClick={next}
          className={`ri-arrow-left-line opacity-0  ${current.bg4} rounded-[999px] px-1 group-hover:opacity-100 text-xl absolute right-197 top-50`}
        ></i>
        <i
          onClick={prev}
          className={`ri-arrow-right-line opacity-0  ${current.bg4} rounded-[999px] px-1 group-hover:opacity-100 text-xl absolute left-200 top-52`}
        ></i>
        <div className="absolute top-90 right-95 flex gap-3">
          {data.map((_, i) => (
            <div
              key={i}
              className={`
        w-3 h-3 rounded-full transition-all duration-300
        ${i === index ? "bg-blue-500 w-6" : "bg-gray-500 opacity-50"}
      `}
            ></div>
          ))}
        </div>
      </div>
      <div className={`flex flex-row-reverse gap-3 mt-10`}>
        <div
          className={`${current.border} ${current.texts} border w-17 h-8 flex justify-center items-center rounded-xl cursor-pointer ${current.hover}`}
        >
          الانتاجية
        </div>
        <div
          className={`${current.border} ${current.texts} border w-17 h-8 flex justify-center items-center rounded-xl cursor-pointer ${current.hover}`}
        >
          الوسائط
        </div>
        <div
          className={`${current.border} ${current.texts} border w-17 h-8 flex justify-center items-center rounded-xl cursor-pointer ${current.hover}`}
        >
          {" "}
          غير ذالك
        </div>
      </div>
      <div className={`flex flex-col gap-5 mt-5 text-right `}>
        <div className={`text-2xl ${current.texts}`}>الانتاجية</div>
        <div
          className={`w-[832px] h-[420px] ${current.bg} ${current.texts} rounded-4xl gap-5 flex flex-col`}
        >
          <div className={`ml-170 flex flex-row-reverse gap-2 mr-5`}>
            <img src="https://www.gstatic.com/lamda/images/tools/logo_workspace_v1_0e3b28db81cc33c470cd.svg" />
            <div
              onClick={() => setOpen(!open)}
              className={` w-[72px] cursor-pointer mt-4  flex justify-start items-start    h-8 rounded-2xl
          
          ${open ? `${current.bg2}` : "bg-[#444746] border border-[#8e918f]"}
          
          
          `}
            >
              {open ? (
                <i
                  className={`ri-checkbox-blank-circle-line text-2xl ml-1 px-1 text-[#0842a0] bg-[#0842a0] rounded-[999px]   `}
                ></i>
              ) : (
                <i className="ri-checkbox-blank-circle-line transform translate-x-7  text-2xl ml-1 px-1 bg-[#c4c7c5] text-[#c4c7c5] rounded-[999px]"></i>
              )}
            </div>
          </div>
          <div className={`flex flex-row-reverse gap-7  `}>
            <div className={` mr-15 flex flex-col gap-5`}>
              {" "}
              <div className={`text-xl w-50 ${current.texts}`}>
                Google Workspace
              </div>
              <div className={`text-md w-50 ${current.text}`}>
                كل ما تبحث عنه من إجابات وملخّصات ستجده من داخل محتواك الشخصي
              </div>
            </div>
            <div className={`flex flex-col gap-5 ml-3 `}>
              <div className={`flex flex-row gap-5`}>
                <div
                  className={`h-[100px] w-[250px] rounded-2xl ${current.bg5}`}
                >
                  <div className={`mt-3 mr-7`}>
                    {" "}
                    Google Calendar{" "}
                    <i className="ri-calendar-schedule-line  rounded-[999px]"></i>
                  </div>
                  <div className={`mr-15 ${current.text} text-sm`}>
                    @Google Calendar
                  </div>
                  <div
                    className={`${current.text2} mt-2 mr-16 font-semibold  cursor-pointer`}
                  >
                    مزيد من المعلومات
                  </div>
                </div>
                <div
                  className={`h-[100px] w-[250px] rounded-2xl ${current.bg5} ${current.texts}`}
                >
                  <div className={`mt-3 mr-7`}>
                    {" "}
                    Gmail{" "}
                    <i className="ri-google-fill border bg-red-500 p-1 rounded-[999px]"></i>
                  </div>
                  <div className={`mr-15 ${current.text} text-sm`}>Gmail@</div>
                </div>
              </div>
              <div className={`flex flex-row gap-5`}>
                <div
                  className={`h-[100px] w-[250px] rounded-2xl ${current.bg5}`}
                >
                  <div
                    className={`h-[100px] w-[250px] rounded-2xl ${current.bg5}`}
                  >
                    <div className={`mt-3 mr-7`}>
                      {" "}
                      Google Drive
                      <i className="ri-drive-line p-1"></i>
                    </div>
                    <div className={`mr-15 ${current.text} text-sm`}>
                      @Google Drive
                    </div>
                  </div>
                </div>
                <div
                  className={`h-[100px] w-[250px] rounded-2xl ${current.bg5}`}
                >
                  <div className={`mt-3 mr-7`}>
                    {" "}
                    Google Docs
                    <i className="ri-file-list-2-line p-1 text-blue-600"></i>
                  </div>
                  <div className={`mr-15 ${current.text} text-sm`}>
                    @Google Docs
                  </div>
                </div>
              </div>
              <div className={`flex flex-row gap-5`}>
                <div
                  className={`h-[100px] w-[250px] rounded-2xl ${current.bg5}`}
                >
                  <div className={`mt-3 mr-7`}>
                    {" "}
                    Google Keep
                    <i className="ri-checkbox-circle-line text-blue-700"></i>
                  </div>
                  <div className={`mr-15 ${current.text} text-sm`}>
                    @Google Keep
                  </div>
                  <div
                    className={`${current.text2} mt-2 mr-16 font-semibold  cursor-pointer`}
                  >
                    مزيد من المعلومات
                  </div>
                </div>
                <div
                  className={`h-[100px] w-[250px] rounded-2xl ${current.bg5}`}
                >
                  <div className={`mt-3 mr-7`}>
                    {" "}
                    مهام Google
                    <i className="ri-lightbulb-ai-line p-1 text-yellow-400"></i>
                  </div>
                  <div className={`mr-15 ${current.text} text-sm`}>
                    @مهام Google
                  </div>
                  <div
                    className={`${current.text2} mt-2 mr-16 font-semibold  cursor-pointer`}
                  >
                    مزيد من المعلومات
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`flex flex-col justify-end text-right items-end ml-130 mt-10 gap-5`}
      >
        <div>الوسائط</div>
        <div
          className={`flex flex-col h-[400px] w-[264px] gap-2 ${current.bg} rounded-4xl p-2`}
        >
          <div>
            <div className={`flex flex-row-reverse  mr-5`}>
              <i className="ri-youtube-fill text-red-800 mt-3 text-4xl"></i>
              <div
                onClick={() => setOpen(!open)}
                className={` w-[72px] cursor-pointer mt-4  flex justify-start items-start    h-8 rounded-2xl
          
          ${open ? `${current.bg2}` : "bg-[#444746] border border-[#8e918f]"}
          
          
          `}
              >
                {open ? (
                  <i
                    className={`ri-checkbox-blank-circle-line text-2xl ml-1 px-1 text-[#0842a0] bg-[#0842a0] rounded-[999px]   `}
                  ></i>
                ) : (
                  <i className="ri-checkbox-blank-circle-line transform translate-x-7  text-2xl ml-1 px-1 bg-[#c4c7c5] text-[#c4c7c5] rounded-[999px]"></i>
                )}
              </div>
            </div>
          </div>
          <div className={`text-[22px]`}>YouTube Music</div>
          <div className={`text-[14px]`}>@YouTube Music</div>
          <div className={`text-[14px]`}>
            يمكنك البحث عن الأغاني والفنانين والقوائم المفضّلة لديك واكتشاف
            المزيد والاستماع إليها وغير ذلك
          </div>
          <div
            className={`${current.bg5} h-40 w-60 rounded-4xl text-center pt-3 ${current.texts}`}
          >
            استمع الى بعض الأغاني
          </div>
        </div>
      </div>
      <div
        className={`flex flex-col justify-end text-right items-end ml-130 mt-10 gap-5`}
      >
        <div>غير ذالك</div>
        <div
          className={`flex flex-col h-[400px] w-[264px] gap-2 ${current.bg} rounded-4xl p-2`}
        >
          <div>
            <div className={`flex flex-row-reverse  mr-5`}>
              <div
                onClick={() => setOpen(!open)}
                className={` w-[72px] cursor-pointer mt-4  flex justify-start items-start    h-8 rounded-2xl
          
          ${open ? `${current.bg2}` : "bg-[#444746] border border-[#8e918f]"}
          
          
          `}
              >
                {open ? (
                  <i
                    className={`ri-checkbox-blank-circle-line text-2xl ml-1 px-1 text-[#0842a0] bg-[#0842a0] rounded-[999px]   `}
                  ></i>
                ) : (
                  <i className="ri-checkbox-blank-circle-line transform translate-x-7  text-2xl ml-1 px-1 bg-[#c4c7c5] text-[#c4c7c5] rounded-[999px]"></i>
                )}
              </div>
            </div>
          </div>
          <div className={`text-[22px]`}>SynthID</div>
          <div className={`text-[14px]`}>@SynthID</div>
          <div className={`text-[14px]`}>
            Tool to verify if medias are made with Google AI or not by detecting
            the SynthID watermark.
          </div>
        </div>
      </div>
      <div
        className={`${current.bg} w-[835px] h-20 mt-20 mb-10 rounded-4xl flex flex-row-reverse pt-3 pr-3 text-center`}
      >
        <div>
          <i className="ri-question-line text-3xl"></i>
        </div>
        <div className={`${current.text2}`}>
          {" "}
          لمعرفة طريقة وأغراض استخدام بياناتك والمعلومات التي يشاركها Gemini مع
          التطبيقات الأخرى، يُرجى الانتقال إلى مركز الخصوصية على "تطبيقات
          Gemini"يفتح الرابط في نافذة جديدة..
        </div>
      </div>
    </div>
  );
};

export default App;
