import React, { useRef } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import AboutSection from "../sections/AboutSection";
import ContactUsSection from "../sections/ContactUsSection";
import MembersSection from "../sections/MembersSection";

export default function Home(){

    const backgroundColor = "#333337";

    const aboutRef = useRef<HTMLDivElement | null>(null);
    const membersRef = useRef<HTMLDivElement | null>(null);
    const contactRef = useRef<HTMLDivElement | null>(null);

    const scrollToSeciton = (ref : React.RefObject<HTMLDivElement | null>) => {
        ref.current?.scrollIntoView({behavior : "smooth", block:"start"})
    }

    return(
        <main style={{ backgroundColor }} className="flex flex-col w-full h-auto gap-20">

            <Navbar
                onClickAbout={() => scrollToSeciton(aboutRef)}
                onClickMembers={() => scrollToSeciton(membersRef)}
                onClickContact={() => scrollToSeciton(contactRef)}
            />

            {/* <Hero/> */}

            <div className="flex flex-col pl-30 pr-30 gap-20">
                <div ref={aboutRef}>
                    <AboutSection/>
                </div>
                <div ref={membersRef}>
                    <MembersSection/>
                </div>
                <div ref={contactRef}>
                    <ContactUsSection/>
                </div>
            </div>            

            <Footer/>

        </main>
    );
    
}