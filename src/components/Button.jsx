

function Button({title, icon, iconPos, Styles, onClick}){
    return(
        <button onClick={onClick} className={`${title ? "py-4.5! px-7.5! flex items-center gap-2 bg-[#299764] border border-[#299764]" : "w-14.5 h-14.5 rounded-[100px] flex items-center justify-center"} ${Styles}`}>
            {iconPos === "left" && icon }
            {title && <span>{title}</span>}
            {iconPos === "right" && icon }
        </button>
    )
}

export default Button;