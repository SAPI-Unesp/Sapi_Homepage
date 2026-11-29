import Footer from "../components/Footer";
import AboutSection from "../sections/AboutSection";
import ContactUsSection from "../sections/ContactUsSection";
import MembersSection from "../sections/MembersSection";

export default function Home(){

    const backgroundColor = "#333337";

    return(
        <main style={{ backgroundColor }} className="flex flex-col w-full h-auto lg:pt-10 gap-20">

            {/* <Hero/> */}

            <div className="flex flex-col pl-30 pr-30 gap-20">
                <AboutSection/>

                <MembersSection/>

                <ContactUsSection/>
            </div>            

            <Footer/>

        </main>
    );
    
}