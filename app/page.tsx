import Image from "next/image";
import Link from "next/link";
import Header from "./components/layout/header";

export default function Home() {
  return (
      <main style={{  display: "flex", flexDirection: "column", alignItems: "center", }}>
        <Header/>
      </main>
  );
}
