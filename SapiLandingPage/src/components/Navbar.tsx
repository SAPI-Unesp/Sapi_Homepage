import { useState } from "react";

type SelectedStates = "about" | "members" | "contact";

interface NavbarProps{
    onClickAbout : () => void,
    onClickMembers : () => void,
    onClickContact : () => void
}

export default function Navbar({onClickAbout, onClickMembers, onClickContact} : NavbarProps){

    const [selected, setSelected] = useState<SelectedStates>("about");

    const unselectedButtonStyle = `text-[18px] text-[#828282] ease-in duration-200`;
    const selectedButtonStyle = `text-[20px] text-[#FFFFFF] border-b-[1px] border-b-[#76FD00] duration-200 ease-in`;

    const handleBtnClick = (btnId : SelectedStates) => {
        setSelected(btnId);
    }

    return(
        <section className="sticky top-0 z-50 w-full pl-4 pr-4 pb-[-1px] bg-[url('/TopBar.svg')] bg-no-repeat flex flex-row justify-between items-center" >

            <h1 className="text-[#76FD00] text-[36px]">{">"} SAPI</h1>

            <div className="flex flex-row gap-5 h-fit">
                <button 
                    className={(selected == "about") ? selectedButtonStyle : unselectedButtonStyle}
                    onClick={() => {handleBtnClick("about"); onClickAbout();}}
                >Sobre nós</button>
                <button 
                    className={(selected == "members") ? selectedButtonStyle : unselectedButtonStyle}
                    onClick={() => {handleBtnClick("members"); onClickMembers();}}
                >Membros</button>
                <button 
                    className="text-[18px] text-[#242426] bg-[#5F803D] rounded-lg p-2  hover:bg-[#659832] duration-100 ease-in-out"
                    onClick={() => {onClickContact()}}
                >Entre em contato</button>
            </div>

        </section>
    );
}