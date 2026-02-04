import { useContext, useState } from "react";
import Button from "../../components/Button";
import { Context } from "../../context/Context";
import { AgeIcon, ControlIcon, FuelIcon, SeatsIcon } from "../../assets/icon";




function Cars() {
    const {CompactList, SportsList, VansList} = useContext(Context);
    const [realCars, setRealCars] = useState(CompactList);

   function FIlterCars(title){
    if(title === "Compact"){
        setRealCars(CompactList);
    }else if(title === "Sports"){
        setRealCars(SportsList);
    }else if(title === "Vans"){
        setRealCars(VansList);
    }else if(title === "View all cars"){
        setRealCars([...CompactList, ...SportsList, ...VansList]);
    }
    

}
function DeleteItem(id){
   const deletebtn = realCars.filter(item => item.id !== id);
   setRealCars(deletebtn);
}
    

  return (
    <section className="pt-33.25!">
        <div className="container">
            <h3 className="font-semibold text-[36px] leading-[100%] text-center">Choose the car of your dreams</h3>
            <p className="text-center text-[16px] ml-75! leading-6 text-[#555555] w-143.75 mt-2.5! mb-10!">We provide our customers with the most incredible driving emotions. That is why there are only world-class cars in our fleet</p>
            <div className="">
                <div className="flex items-center gap-4 justify-center mb-6!">
                    <Button onClick={() => FIlterCars("Compact")} title={"Compact"} Styles={"bg-[#fff] text-[#000] border-[#E5E7EA] hover:bg-[#F5F5F5] duration-300 cursor-pointer rounded-full"}/>
                    <Button onClick={() => FIlterCars("Sports")} title={"Sports cars"} Styles={"bg-[#fff] text-[#000] border-[#E5E7EA] hover:bg-[#F5F5F5] duration-300 cursor-pointer rounded-full"}/>
                    <Button onClick={() => FIlterCars("Vans")} title={"Vans"} Styles={"bg-[#fff] text-[#000] border-[#E5E7EA] hover:bg-[#F5F5F5] duration-300 cursor-pointer rounded-full"}/>
                    <Button title={"Create"} Styles={"bg-[#fff] text-[#000] border-[#E5E7EA] hover:bg-[#F5F5F5] duration-300 cursor-pointer rounded-full"}/>
                </div>
                <ul className="flex flex-wrap gap-5">
                    {realCars.map(item => (
                        <li onDoubleClick={() => DeleteItem(item.id)} key={item.id} className="w-94 bg-[#F5F5F5] py-6! px-7.5! rounded-2xl">
                             <h2 className="font-semibold text-[24px] leading-[100%] mb-2!">{item.name}</h2>
                             <p className="font-medium text-[16px] leading-[100%] text-[#555555]">{item.type}</p>
                             <img src={item.img} alt={item.name} className="w-94 h-55 object-contain"/>
                            <div className="flex gap-20 mb-6!">
                                <div className="flex items-center gap-3">
                                <SeatsIcon/>
                                <p >{item.seats} Seats</p>
                                </div>
                                <div className="flex items-center gap-3">
                                <ControlIcon/>
                                <p>{item.transmission}</p>
                                </div>
                            </div>
                            <div className="flex gap-15">
                                <div className="flex items-center gap-3">
                                <AgeIcon/>
                                <p>{item.ageRequirement}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                <FuelIcon/>
                                <p>{item.fuel}</p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
         <Button onClick={() => FIlterCars("View all cars")} title={"View all cars"} Styles={"bg-[#299764] text-[#fff] border-[#E5E7EA] hover:bg-[#077743] duration-300 cursor-pointer rounded-full ml-[514px]! mt-10!"}/>
        </div>
    </section>
  )
}



export default Cars;