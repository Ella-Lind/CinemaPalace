import Link from "next/link";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function AboutPage() {
    return (
        <main style={{  display: "flex", flexDirection: "column", alignItems: "center", }}>
            <Header/>
            <div className="w-[80vw] p-2 -mt-[2vw]">
                <h1 className="text-gold text-[2vw]">
                    Welcome to my very first dive into frontend development!
                </h1>
                <p className=" text-gold text-[1vw]">
                    This project was built primarily as a place to experiment, learn, and figure out how things actually work on the client side.

                    The feature I am most proud of, and the centerpiece of the application, is the cinema booking system. I spent the most time on this, and if you look at the code for the booking engine, it's a bit messy since i didn't have a big plan and just kind of worked through the issues as they arose.

                    This project isn't 100% finished and realistically probably never will be. I had a lot of fun and learned a lot!:D
                </p>
            </div>

            <Footer/>
        </main>
    );
}