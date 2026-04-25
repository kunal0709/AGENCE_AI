// import React from "react";
// import assets from "../assets/assets";
// import { motion } from "motion/react"
// const Hero = () => {
//   return (
//     <div
//       id="hero"
//       className="flex flex-col items-center gap-6 py-20 px-4 sm:px-12
//      lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700"
//     >
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         viewport={{ once: true }}
//         className="inline-flex items-center gap-2 border border-gray-300 p-1.5 pr-4 rounded-full"
//       >
//         <img src={assets.group_profile} alt="" />
//         <p>mTrusted by 10k+ people</p>
//       </motion.div>

//       < motion.h1
//         initial={{ opacity: 0, y: 50 }}
//         transition={{ duration: 0.6, delay: 0.2 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}

//         className=" text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium xl:leading-[95px] max-w-5xl ">
//         {" "}
//         Turning imagination into{" "}
//         <span
//           className="inline-block bg-gradient-to-r 
//   from-indigo-400 via-blue-400 to-cyan-400 
//   bg-clip-text text-transparent"
//         >
//           digital
//         </span>{" "}
//         impact
//       </motion.h1>

//       <motion.p
//         initial={{ opacity: 0, y: 50 }}
//         transition={{ duration: 0.6, delay: 0.2 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         className="text-sm sm:text-lg font-medium text-gray-500 dark:text-white/ 75 max-w-4/5 sm:max-wlgpb-3">
//         Creating meaningful connection and turing big ideas into interactive
//         digital experiences.
//       </motion.p>

//       <motion.div
//         whileInView={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.6, delay: 2 }}
//         viewport={{ once: true }}
//         className="relative">
//         <img src={assets.hero_img} alt="" className="w-full max-w-6xl" />
//         <img
//           src={assets.bgImage1}
//           alt=""
//           className="absolute -top-24 -right-40 sm:-top-100 sm:-right-70 -z-1 dark:dark:hidden"
//         />
//       </motion.div>
//     </div>
//   );
// };

// export default Hero;








import React from "react";
import assets from "../assets/assets";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <div
      id="hero"
      className="flex flex-col items-center gap-6 py-20 px-4 sm:px-12
      lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white"
    >
      {/* Top Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-600 p-1.5 pr-4 rounded-full"
      >
        <img src={assets.group_profile} alt="" className="w-6 h-6" />
        <p>Trusted by 10k+ people</p>
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium xl:leading-[95px] max-w-5xl"
      >
        Turning imagination into{" "}
        <span
          className="inline-block bg-gradient-to-r 
          from-indigo-400 via-blue-400 to-cyan-400 
          bg-clip-text text-transparent"
        >
          digital
        </span>{" "}
        impact
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75 max-w-3xl pb-3"
      >
        Creating meaningful connections and turning big ideas into interactive
        digital experiences.
      </motion.p>

      {/* Image Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
        className="relative"
      >
        <img
          src={assets.hero_img}
          alt=""
          className="w-full max-w-6xl"
        />

        <img
          src={assets.bgImage1}
          alt=""
          className="absolute -top-24 -right-40 sm:-top-40 sm:-right-40 -z-10 dark:hidden"
        />
      </motion.div>
    </div>
  );
};

export default Hero;