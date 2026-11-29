import sapi_logo from "../assets/unnamed-removebg-preview 1.png";
import github_logo from "../assets/Emblema_Neon_do_Octocat-removebg-preview 1.png";
import logo_unesp from "../assets/logoUnesp 1.png"
import logo_fc from "../assets/logoFc 1.png"
import logo_dco from "../assets/logoDco 1.png"
import email_icon from "../assets/email_verde_76FD00 1.png"
import { ArrowUpRight } from "lucide-react";


export default function Footer(){

    return(
        <footer className={`w-full bg-[#242426] pl-20 pr-20 pt-5 pb-5`}>

            <div className="flex flex-row gap-70">

                {/* Parte Esquerda */}
                <div>
                    
                    {/* Logo e slogam */}
                    <div className="flex flex-row items-center justify-start">
                        <img src={sapi_logo} alt="" className="w-60.5 h-60.5"/>
                        <div className="flex flex-col justify-center gap-2">
                            <label className="text-[70px] uppercase text-[#76FD00]">Sapi</label>
                            <label className="text-[25px] text-white">Transformando conhecimento em impacto social.</label>
                        </div>
                    </div>

                    {/* Logos Unesp */}
                    <div className="flex felx-row items-center justify-start gap-10">
                        <img src={logo_unesp} alt="" className="w-[290px] h-[93px]"/>
                        <img src={logo_fc} alt="" className="w-[146px] h-[83px]" />
                        <img src={logo_dco} alt="" className="w-[253px] h-[134px]"/>
                    </div>

                </div>

                {/* Parte Direita */}
                <div className="flex flex-col gap-30 items-center justify-center">

                    {/* Àrea do Github */}
                    <div className="flex flex-row items-center gap-4">
                        <img src={github_logo} alt="" className="w-[84px] h-[84px]" />
                        <div className="flex flex-col">
                            <h1 className="text-white text-[70px]">GitHub</h1>
                            <p className="text-[#76FD00] text-[25px]">Acesse nossos projetos</p>
                        </div>
                    </div>

                    {/* Àrea do Email */}
                    <div className="flex flex-row items-center gap-4">
                        <img src={email_icon} alt="" className="w-[74px] h-[74px]" />
                        <div className="flex flex-col">
                            <p className="text-white text-[25px]">sapi.unesp@gmail.com</p>
                        </div>
                    </div>

                </div>

            </div>

            {/* Barra de divisão horizontal */}
            <hr className="p-[3px] w-full bg-[#449300]"/>

            <div className="flex flex-row justify-between items-center pt-4 pr-20">

                {/* Direitos e créditos */}
                <div className="flex flex-col">
                    <p className="text-[#76FD00] text-[25px]">© 2026 SAPI. Todos os direitos reservados.</p>
                    <p className="text-[#76FD00] text-[25px]">Desenvolvido pela equipe SAPI</p>
                </div>

                {/* Botão para voltar ao topo */}
                <button className="flex flex-row text-[#76FD00] items-center hover:text-[#56a115] text-[20px]"
                    onClick={() => {
                            scroll({
                                behavior: "smooth",
                                top: 0 
                            })
                        }
                    }
                >Voltar ao topo <ArrowUpRight/> </button>

            </div>

        </footer>
    );
}