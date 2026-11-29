import placeholderimg from "../assets/Sapo Pixel no Atendimento Sem Fundo 1.svg"
import InputTextForms from "../components/InputTextForms";
import TextAreaForms from "../components/TextAreaForms";

export default function ContactUsSection(){

    return(
        <section className="flex flex-col w-full gap-10">
            
            <h1 className="border-l-4 border-[#76FD00] uppercase text-[36px] pl-4 text-[#FEFFFE]"> contate nos </h1>

            <div className="flex flex-row gap-30 align-middle justify-center items-center text-[#74ae23]">  
            
                <img src={placeholderimg} className="relative w-[35%]" />
                
                <div className="flex flex-col w-[60%] gap-2">

                    <div className="flex flex-row gap-4">
                        <InputTextForms title="Nome"/> 
                        <InputTextForms title="Telefone"/>
                    </div>
                    <div className="flex flex-col w-full">
                        <InputTextForms title="Email"/>
                    </div>
                    <div className="flex flex-col w-full">
                        <TextAreaForms title="Mensagem"/>
                    </div>

                    <button className="uppercase w-full text-[#FEFFFE] bg-[#517224] hover:bg-[#6c9632] transition-colors duration-300 ease-in-out px-10 py-3"> enviar </button>
                </div>
            
            </div>

        </section>
    );

}
