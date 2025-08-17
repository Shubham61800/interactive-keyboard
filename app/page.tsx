import KeyButton from "@/components/KeyButton";
import Link from "next/link";
import React from "react";

export default function page() {
  return (
    <div className="flex flex-col justify-center items-center h-screen w-full bg-black gap-5 ">
      <div className="flex flex-col w-8/12 justify-center items-center">
        <div className="text-[32px] font-bold font-sans text-white flex flex-col justify-center">
          Interactive Keyboard
        </div>

        <div className="w-6/12 font-medium text-gray-400 text-center">
          Completed the Assignment of Interactive keyboard from Mannu Arora
          Tailwind Playlist.
        </div>
      </div>
      <div className=" bg-white/30 p-4 max-w-[752px] rounded-2xl flex flex-col shrink border-gray-400 border-1">
        <div className="flex justify-center items-center gap-1 mb-1">
          <KeyButton className="w-18 flex justify-start items-end">
            esc
          </KeyButton>
          <KeyButton>F1</KeyButton>
          <KeyButton>F2</KeyButton>
          <KeyButton>F3</KeyButton>
          <KeyButton>F4</KeyButton>
          <KeyButton>F5</KeyButton>
          <KeyButton>F6</KeyButton>
          <KeyButton>F7</KeyButton>
          <KeyButton>F8</KeyButton>
          <KeyButton>F9</KeyButton>
          <KeyButton>F10</KeyButton>
          <KeyButton>F11</KeyButton>
          <KeyButton>F12</KeyButton>
          <KeyButton>
            <div className="w-8 h-8 rounded-full bg-gray-900 shadow shadow-white"></div>
          </KeyButton>
        </div>
        <div className="flex justify-center items-center gap-1 mb-1">
          <KeyButton>~</KeyButton>
          <KeyButton>1</KeyButton>
          <KeyButton>2</KeyButton>
          <KeyButton>3</KeyButton>
          <KeyButton>4</KeyButton>
          <KeyButton>5</KeyButton>
          <KeyButton>6</KeyButton>
          <KeyButton>7</KeyButton>
          <KeyButton>8</KeyButton>
          <KeyButton>9</KeyButton>
          <KeyButton>0</KeyButton>
          <KeyButton>-</KeyButton>
          <KeyButton>+</KeyButton>
          <KeyButton className="flex justify-end items-end w-18">
            delete
          </KeyButton>
        </div>

        <div className="flex justify-start items-center gap-1 mb-1">
          <KeyButton className="flex justify-start items-end w-18">
            tab
          </KeyButton>
          <KeyButton>Q</KeyButton>
          <KeyButton>W</KeyButton>
          <KeyButton>E</KeyButton>
          <KeyButton>R</KeyButton>
          <KeyButton>T</KeyButton>
          <KeyButton>Y</KeyButton>
          <KeyButton>U</KeyButton>
          <KeyButton>I</KeyButton>
          <KeyButton>O</KeyButton>
          <KeyButton>P</KeyButton>
          <KeyButton>{"["}</KeyButton>
          <KeyButton>{"]"}</KeyButton>
          <KeyButton>|</KeyButton>
        </div>
        <div className="flex justify-center items-center gap-1 mb-1">
          <KeyButton className="flex justify-start items-end w-22">
            caps lock
          </KeyButton>
          <KeyButton>A</KeyButton>
          <KeyButton>S</KeyButton>
          <KeyButton>D</KeyButton>
          <KeyButton>F</KeyButton>
          <KeyButton>G</KeyButton>
          <KeyButton>H</KeyButton>
          <KeyButton>J</KeyButton>
          <KeyButton>K</KeyButton>
          <KeyButton>L</KeyButton>
          <KeyButton>;</KeyButton>
          <KeyButton>{"'"}</KeyButton>
          <KeyButton className="flex justify-end items-end w-22">
            return
          </KeyButton>
        </div>
        <div className="flex justify-center items-center gap-1 mb-1">
          <KeyButton className="flex justify-start items-end w-26">
            shift
          </KeyButton>
          <KeyButton>Z</KeyButton>
          <KeyButton>X</KeyButton>
          <KeyButton>C</KeyButton>
          <KeyButton>V</KeyButton>
          <KeyButton>B</KeyButton>
          <KeyButton>N</KeyButton>
          <KeyButton>M</KeyButton>
          <KeyButton>,</KeyButton>
          <KeyButton>.</KeyButton>
          <KeyButton>/</KeyButton>
          <KeyButton className="flex justify-end items-end w-26">
            shift
          </KeyButton>
        </div>
        <div className="flex justify-center items-center gap-1 mb-1">
          <KeyButton>fn</KeyButton>
          <KeyButton>control</KeyButton>
          <KeyButton>option</KeyButton>
          <KeyButton className="shadow-blue-500">command</KeyButton>
          <KeyButton className="w-70"></KeyButton>
          <KeyButton>command</KeyButton>
          <KeyButton>option</KeyButton>
          <div className="w-30 bg-transparent">
            <div className="flex shrink items-end gap-1">
              <KeyButton className="max-h-6 max-w-9 rounded-none">
                {"<"}
              </KeyButton>
              <div className="flex flex-col gap-[2px]">
                <KeyButton className="max-h-6 max-w-9">{"^"}</KeyButton>
                <KeyButton className="max-h-6 max-w-9">{">"}</KeyButton>
              </div>
              <KeyButton className="max-h-6 max-w-9">{">"}</KeyButton>
            </div>
          </div>
        </div>
      </div>
      <div className="flex stroke-white text-white gap-2 font-sans">
        Built By <span className="font-semibold"> Shubham Solanki</span>
        <Link href={"https://x.com/shubham03__"} target="_blank">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="current-color"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="icon icon-tabler icons-tabler-outline icon-tabler-brand-x"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
            <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
          </svg>
        </Link>
        <Link
          href={"https://www.linkedin.com/in/shubhamsolanki12/"}
          target="_blank"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="icon icon-tabler icons-tabler-filled icon-tabler-brand-linkedin fill-white"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M17 2a5 5 0 0 1 5 5v10a5 5 0 0 1 -5 5h-10a5 5 0 0 1 -5 -5v-10a5 5 0 0 1 5 -5zm-9 8a1 1 0 0 0 -1 1v5a1 1 0 0 0 2 0v-5a1 1 0 0 0 -1 -1m6 0a3 3 0 0 0 -1.168 .236l-.125 .057a1 1 0 0 0 -1.707 .707v5a1 1 0 0 0 2 0v-3a1 1 0 0 1 2 0v3a1 1 0 0 0 2 0v-3a3 3 0 0 0 -3 -3m-6 -3a1 1 0 0 0 -.993 .883l-.007 .127a1 1 0 0 0 1.993 .117l.007 -.127a1 1 0 0 0 -1 -1" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
