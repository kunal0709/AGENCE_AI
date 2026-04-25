// import React, { useEffect, useRef, useState } from "react";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import TrustedBy from "./components/TrustedBy";
// import Services from "./components/Services";
// import OurWork from "./components/OurWork";
// import Teams from "./components/Teams";
// import ContactUs from "./components/ContactUs";
// import { Toaster } from "react-hot-toast";
// import Footer from "./components/Footer";

// const App = () => {
//   const [theme, setTheme] = useState(
//     localStorage.getItem("theme") ? localStorage.getItem("theme") : "light",
//   );
//   const dotRef = useRef(null)
//   const outlineRef = useRef(null)

//   // refs for custom cursor position tracking


//   const mouse = useRef({ x: 0, y: 0 })
//   const position = useRef({ x: 0, y: 0 })
  
//   useEffect(()=>{
//     const handleMouseMove=(e)=>{
//       mouse.current.x=e.clientX 
//       mouse.current.y=e.clientY 

//     }
//     document.addEventListener('mousemove',handleMouseMove)
  
//     const animate=()=>{
//       position.current.x+=(mouse.current.x-position.current.x) *0.1
//             position.current.y+=(mouse.current.x-position.current.y) *0.1

//               if(dotRef.current && outlineRef.current){
//                 dotRef.current.style.transform=`translate3d${mouse.current.x-6}px, ${mouse.current.x-6}px `
//                 outlineRef.current.style.transform=`translate3d${mouse.current.x-6}px, ${mouse.current.y-6}px `
//     }
//   }

//   },[])





//   return (
//     <div className="dark:bg-black relative">
//       <Navbar theme={theme} setTheme={setTheme} />
//       <Toaster />
//       <Hero />
//       <TrustedBy />
//       <Services />
//       <OurWork />
//       <Teams />
//       <ContactUs />
//       <Footer theme={theme} />

//       {/* custom curor */}
//       <div ref={outlineRef} className="fixed top-0 left-0 h-10 w-10 rounded-full 
//                         border border-prmary pointer-events-nonw z-[9999]">

//       </div>
//       {/* Custom cursor dot' */}
//       <div ref={dotRef} className="flexed top-0 left-0 h-3 w-3 rounded-full 
//                                  bg-primary pointer-events-none z-[9999]"></div>
//     </div>
//   );
// };

// export default App;















import React, { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Services from "./components/Services";
import OurWork from "./components/OurWork";
import Teams from "./components/Teams";
import ContactUs from "./components/ContactUs";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";

const App = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const dotRef = useRef(null);
  const outlineRef = useRef(null);

  const mouse = useRef({ x: 0, y: 0 });
  const position = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    document.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      // smooth follow (outline)
      position.current.x += (mouse.current.x - position.current.x) * 0.1;
      position.current.y += (mouse.current.y - position.current.y) * 0.1;

      if (dotRef.current && outlineRef.current) {
        // dot (instant)
        dotRef.current.style.transform = `
          translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0)
          translate(-50%, -50%)
        `;

        // outline (smooth)
        outlineRef.current.style.transform = `
          translate3d(${position.current.x}px, ${position.current.y}px, 0)
          translate(-50%, -50%)
        `;
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="dark:bg-black relative">
      <Navbar theme={theme} setTheme={setTheme} />
      <Toaster />
      <Hero />
      <TrustedBy />
      <Services />
      <OurWork />
      <Teams />
      <ContactUs />
      <Footer theme={theme} />

      {/* Cursor Outline */}
      <div
        ref={outlineRef}
        className="fixed top-0 left-0 h-10 w-10 rounded-full border border-blue-500 pointer-events-none z-[9999]"
          style={{transition:`transform 0.1s ease-out`}}
      ></div>

      {/* Cursor Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-3 w-3 rounded-full bg-blue-500 pointer-events-none z-[9999]"
      ></div>
    </div>
  );
};

export default App;