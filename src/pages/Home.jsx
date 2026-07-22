import { Navbar } from "../components/Navbar";
import { ThemeToggle } from "../components/ThemeToggle";
import {HeroSection} from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { Skills } from "../components/Skills";
import {Projects} from "../components/Projects";
import { Contact } from "../components/Contact";
import {Footer} from"../components/Footer";
export const Home = () => {

   return (
   <div className = "min-h-screen bg-background text-foreground overflow-x-hidden">

   {/*Theme Toggles*/}
    <ThemeToggle />


   {/*Background Effects */}


   {/*Navbar*/}

    <Navbar />

   {/*MainContent*/}


   <main>
      <HeroSection /> 
      <AboutSection/ > 
      <Skills/ >
      <Projects/ > 
      <Contact />



   </main>
   
   {/*Footer*/} 
   <Footer/>
   </div>
   );

};