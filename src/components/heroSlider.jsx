import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Slider from "react-slick";
import carousel1 from '../assets/images/hero-carousel-1.jpg';
import carousel2 from '../assets/images/hero-carousel-2.jpg';
import carousel3 from '../assets/images/hero-carousel-3.jpg';
import carousel4 from '../assets/images/hero-carousel-4.jpg';
import carousel5 from '../assets/images/hero-carousel-5.jpg';
import { spread } from "axios";

export default function HeroSlider() {
  const slides = [
    {id: 1, image: carousel1, alt:'Image 1', title: 'Modern General Hospital', description: 'Providing comprehensive healthcare with advanced technology and compassionate care'},
    {id: 2, image: carousel2, alt:'Image 2', title: 'City Medical Center', description: 'Specialized doctors and modern facilities for all your family’s health needs'},
    {id: 3, image: carousel3, alt:'Image 3', title: 'Sunrise Children’s Hospital', description: 'Dedicated to child health with expert pediatricians and a friendly environment'},
    {id: 4, image: carousel4, alt:'Image 4', title: 'Hope Heart Institute', description: 'Excellence in cardiac care with cutting-edge treatment and experienced surgeons'},
    {id: 5, image: carousel5, alt:'Image 5', title: 'Green Life Hospital', description: 'Focused on wellness, prevention, and patient-centered medical services'},
  ];

  const settings = {
    dots:true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    cssEase: "linear",
    autoplay: true,
    autoplaySpeed: 5000

  };

  return (
    <section className="w-full h-[80vh]">
      <Slider {...settings}>
        {slides.map((slide) => (
          <div className="relative w-full h-[80vh]" key={slide.id}>
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-4 bg-black/50">
              <div className="  p-4 rounded">
                <h5 className="text-4xl font-bold mb-2 text-white">{slide.title}</h5>
                <p className="text-2xl mb-2 text-white">{slide.description}</p>
                
              </div>
              <button className= "text-white bg-blue-700 hover:bg-blue-800 cursor-pointer px-6 py-3 rounded-2xl transition duration-300">Read More</button>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
