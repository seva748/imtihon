import { LoginIcon, MoonIcon } from "../../assets/icon";
import { Logo } from "../../assets/images";
import Button from "../../components/Button";
import NavItem from "../../components/NavItem";




function Header() {
  const NavList =[
    {id:1, title:"Categories", link:"#", children:[]},
    {id:2, title:"About Us", link:null, children:[
    {id:3, title:"News", link:"#", children:[]},
    {id:4, title:"Careers", link:"#", children:[]},
    {id:5, title:"Locations", link:"#", children:[]},
    ]},
    {id:6, title:"Help center", link:null, children:[
    {id:7, title:"FAQ", link:"#", children:[]},
    {id:8, title:"Contact us", link:"#", children:[]},
    ]},
  ]
  return (
    <header className="border-b border-[#E5E7EA] ">
     <div className="container">
        <div className="flex items-center justify-between py-4.5!">
            <img src={Logo} alt="Site logo" width={150} height={40}/>
            <div className="flex gap-2.5">
                {NavList.map((item) => <NavItem item={item} key={item.id}/>)}
            </div>
            <div className="flex items-center gap-5">
              <a className="font-semibold text-[18px] leading-[100%]" href="tel:+18554200000">+1 855 420 0000</a>
              <Button Styles="bg-[#F5F5F5] cursor-pointer" iconPos={"right"} icon={<MoonIcon/>}/>
              <Button title="Login" Styles="text-white rounded-[100px] cursor-pointer duration-300 hover:bg-[#077743]" iconPos={"right"} icon={<LoginIcon/>}/>
            </div>
        </div>
     </div>
    </header>
  );
}
export default Header;  