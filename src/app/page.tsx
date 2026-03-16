"use client";
import Image from "next/image";

export default function Home() {
  return (
    <>
    <div>안녕하세요</div>
    <button onClick={() => alert('안녕하세요')}>클릭</button>
    </>
  );
}