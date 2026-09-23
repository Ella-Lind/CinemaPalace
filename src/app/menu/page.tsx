import Link from "next/link";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function MenuPage() {
    return (
        <main style={{  display: "flex", flexDirection: "column", alignItems: "center", }}>
            <Header/>
            <div className="relative w-[80vw] -mt-[2vw]">
                <img src="/Frame-24.svg" className="absolute top-0 left-0 w-full z-0"/>
                <img src="/Frame-33.svg" className="absolute top-0 left-0 w-full z-10"/>
            </div>
            <img src="/popcorn-svgrepo-com.svg" className="absolute top-280 left-0 z-20"/>
        </main>
    );
}