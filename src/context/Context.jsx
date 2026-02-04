import { createContext } from "react";
import {Altima,Corolla,Fiesta,Rogue,Traverse,Versa,Amg,FordTransit,FordTransit12,FordTransit15,MercedesS,Pacifica,Royse,Silverado,Sprinter,Urus} from '../assets/images';


 const Context = createContext()


const CarInfoContext = ({children}) => {

    const CompactList = [
        {id:1, name:"Ford Fiesta", img:Fiesta, type:"Economy Car", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 2.5 km"},
        {id:2, name:"Nissan Versa", img:Versa, type:"Compact Car", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3 km"},
        {id:3, name:"Toyota Corolla", img:Corolla, type:"Mid-size Car", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3.2 km"},
        {id:4, name:"Nissan Rogue", img:Rogue, type:"Mid-size SUV", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3.5 km"},
        {id:5, name:"Chevy Traverse", img:Traverse, type:"Full-size SUV", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3.7 km"},
        {id:6, name:"Nissan Altima", img:Altima, type:"Full-size Car", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3.8 km"},
    ]
    const SportsList = [
        {id:1, name:"Royce rolls ghost", img:Royse, type:"Full-size Car", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 2.5 km"},
        {id:2, name:"Mercedes s class", img:MercedesS, type:"Full-size Car", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3 km"},
        {id:3, name:"Lamborghini urus", img:Urus, type:"Mid-size Car", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3.2 km"},
        {id:4, name:"Mercedes g63 amg", img:Amg, type:"Mid-size SUV", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3.5 km"},
    ]
      const VansList = [
        {id:1, name:"15-Passenger Ford Transit", img:FordTransit15, type:"Full-size Car", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 2.5 km"},
        {id:2, name:"Chrysler Pacifica", img:Pacifica, type:"Full-size Car", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3 km"},
        {id:3, name:"Chevy Silverado 4500HD", img:Silverado, type:"Mid-size Car", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3.2 km"},
        {id:4, name:"12-Passenger Ford Transit", img:FordTransit12, type:"Mid-size SUV", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3.5 km"},
        {id:5, name:"15-Passenger Ford Transit ", img:FordTransit, type:"Mid-size SUV", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3.7 km"},
        {id:6, name:"NMercedes-Benz Sprinter", img:Sprinter, type:"Mid-size SUV", seats:5, transmission:"Automatic", ageRequirement:"21+ Years", fuel:"1-lit / 3.8 km"},
    ]


    return <Context.Provider value={{CompactList, SportsList, VansList}}>{children}</Context.Provider>
}

export  { Context, CarInfoContext};