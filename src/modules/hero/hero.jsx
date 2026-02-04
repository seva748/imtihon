import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import './hero.css';
import { Pagination } from 'swiper/modules';
import { CompactCars, SportsCars, Vans } from '../../assets/images';
import Button from '../../components/Button';
import { SearchIcon } from '../../assets/icon';

function Hero() {
    const PaginationList = [
        {id:1, Img: CompactCars, title:"Compact cars", desc:"Rent cars as you are comfortable and where you are comfortable."},
        {id:2, Img: SportsCars, title:"Sports cars", desc:"Rent cars as you are comfortable and where you are comfortable."},
        {id:3, Img: Vans, title:"Vans", desc:"Rent cars as you are comfortable and where you are comfortable."},
    ]
  return (
    <>
    <section className='pt-5!'>
        <div className="container relative">
      <Swiper pagination={true} modules={[Pagination]} className="mySwiper">
        {PaginationList.map((item) => (
        <SwiperSlide style={{backgroundImage:`url(${item.Img})`}} key={item.id} className='flex flex-col gap-2.5'>
            <h2 className='font-semibold text-[36px] leading-[100%] text-white'>{item.title}</h2>   
            <p className='font-normal text-[16px] leading-[100%] text-white w-104 text-center'>{item.desc}</p>
        </SwiperSlide>
        ))}
      </Swiper>
        <form className='absolute -bottom-8 left-75 bg-white w-150 z-10 rounded-full shadow-lg'>
            <label className='flex items-center'>
                <input className='font-medium text-[18px] leading-[100%] text-[#555555] py-5.5! pl-7.5! pr-74!' type="text" placeholder='Find the car of your dreams'/>
                 <Button Styles="bg-[#299764] cursor-pointer duration-300 hover:bg-[#077743] " iconPos={"right"} icon={<SearchIcon/>}/>
            </label>
        </form>
        </div>
    </section>
    </>
  );
}


export default Hero;