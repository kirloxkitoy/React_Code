import React from 'react';
import './Hero.css';

interface HeroProps{
    children: React.ReactNode;
}

 const Hero: React.FC<HeroProps>=({ children }) =>{
 return( 
   <section id="home" className="hero-section align-items-center justify-content-center bg-light text-center vh-100">
         {children}
      </section>
 );
};
export default Hero;