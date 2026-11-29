
export interface InputTextFormsProps{
    title : string
}

export default function InputTextForms({title} : InputTextFormsProps){

    return(
        <div className="flex flex-col w-full">
            <label className="uppercase text-[14px]">{title}</label>
            <div className="group relative w-full overflow-hidden bg-lime-600 p-0.5">
                <span className="absolute inset-[-1000%] opacity-0 transition-opacity duration-500 group-focus-within:opacity-100 animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#018b0f,#84cc16,#9cff7b,#018b0f,#84cc16,#018b0f,#9cff7b,#84cc16,#018b0f)]" />
                <input 
                type="text" 
                className="relative z-10 w-full h-10 border-none bg-[#323238] px-3 py-2 text-white focus:outline-none" 
                />
            </div>
        </div>
    );

}