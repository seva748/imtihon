import { NavIcon } from "../assets/icon"



function NavItem({item}) { 
    return (  
        <>
        {!item.children.length > 0 ?  <a className="py-4.5! px-4! font-medium text-[18px] cursor-pointer leading-[100%]" href={item.link}>{item.title}</a> : 
        <div className="flex relative popap-wrapper items-center cursor-pointer  ">
            <strong className="py-4.5! px-4! font-medium text-[18px] leading-[100%]">{item.title}</strong>
            <NavIcon/>
            <div className="absolute z-10  popap-invest duration-300 flex flex-col p-2.5! bg-slate-50 overflow-hidden rounded-[20px] shadow-xl/10 w-full h-0 opacity-0">
                {item.children.map(item2 => (
                   <a className="py-4.5! pl-3! w-full font-medium text-[18px] hover:bg-white  rounded-[20px] cursor-pointer leading-[100%]" href={item2.link} key={item2.id}>{item2.title}</a>
                ))}
            </div>

        </div>
        }
        </>
     )
}

export default NavItem