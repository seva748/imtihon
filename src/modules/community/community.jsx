import { GoogleIcon, StarIcon } from "../../assets/icon";
import Button from "../../components/Button";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import './community.css';
import { Navigation } from 'swiper/modules';

import './community.css'
import { Man, Star, Woman, Woman2 } from "../../assets/images";

function Community() {
    const communityList = [
        {id:1, img:Man, name:"Savannah Nguyen", email:"savannahnguyen@gmail.com", desc:"Sagittis sed tortor, elementum vitae varius sodales consectetur. Vitae arcu ut morbi bibendum ullamcorper feugiat. Venenatis hendrerit cursus egestas sit ornare nunc vulputate aliquam sapien. Pulvinar nunc consectetur nibh consectetur mollis mauris est mauris amet. Sed hac vehicula id et dui morbi quam pulvinar condimentum. Senectus sed varius interdum nunc, arcu vulputate massa." },
        {id:2, img:Woman, name:"Ronald Richards", email:"ronaldrichards@gmail.com", desc:"Placerat pulvinar in amet sem id gravida nisi leo. A dignissim est pellentesque mi quisque vel mi ut. Porttitor blandit auctor odio a ornare felis tortor bibendum molestie. "},
        {id:3, img:Woman2, name:"Kristin Watson", email:"kristinwatson@gmail.com", desc:"Id adipiscing vulputate arcu pretium dignissim. Felis vulputate tellus velit consectetur. Congue convallis aliquam eget ullamcorper quam pellentesque cursus. Dictumst mauris ac, quis orci morbi ultrices faucibus volutpat mauris. Bibendum sed ut lectus facilisi amet orci. Interdum massa orci urna id ac cras arcu." }
    ]

    return (
        <>
        <section className="bg-[#F5F5F5] mt-40! mb-40!">
            <div className="container">
                <div className="flex items-center justify-between bg-white">
                <div className="bg-white ">
                    <a className="flex gap-2 items-center text-[#4285F4]" href="#"><GoogleIcon/> From Google</a>
                    <h1>Hear what the community is saying</h1>
                    <p>More interesting reviews on Instagram</p>
                    <Button title={"Instagram"} Styles={"line text-[#fff] bg-transparent hover:bg-[#077743] border-transparent duration-300 cursor-pointer rounded-full mt-6!"}/>
                </div>
                <div className="">
             <Swiper
        slidesPerView={'auto'}
        centeredSlides={true}
        spaceBetween={30}
        navigation={true}modules={[Navigation]} className="CommunitySwiper">
        <div className="swiper-wrapper">
            {communityList.map((item) => (
        
        <SwiperSlide>
             <div className="bg-white py-6! px-6! w-105! h-83.25 rounded-2xl">
                <div className="flex gap-3">
                    <img className="rounded-full w-10! h-10" src={item.img} alt={item.name} width={42}/>
                    <div className="mr-16.5! mb-3.5!">
                        <h2 className="font-semibold text-[16px] leading-[100%]">{item.name}</h2>
                        <a className="font-normal text-[14px] text-[#555555]" href={`mailto:${item.email}`}>{item.email}</a>
                    </div>
                    <GoogleIcon/>
                </div>
                <p className="text-[14px] leading-5 mt-3 w-93 border-b border-[#E0E0E0] pb-6.25!">{item.desc}</p>
                <div className="flex items-center pt-6!">
                    <p className="w-25 font-medium text-[14px] ">Star rating:</p>
                    <img className="w-31! " src={Star} alt="Star Rating" />
                </div>
            </div>

        </SwiperSlide>
            ))}
        </div>
       
      </Swiper>
                </div>
                </div>
            </div>
        </section>
        </>
    )
}


export default Community;



