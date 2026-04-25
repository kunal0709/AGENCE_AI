// import React from "react";
// import Title from "./Title";
// import assets from "../assets/assets";
// import toast from "react-hot-toast";
// const ContactUs = () => {
//   const onSubmit = async (event) => {
//     event.preventDefault();
//     const formData = new formData(event.target);

//     formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

//  try {
     
//     const response = await fetch("https://api.web3forms.com/submit", {
//       method: "POST",
//       body: formData,
//     });

//     const data = await response.json();
//     if (data.success) {
//      toast.success('Thank you for your submission!')
//       event.target.reset();
//     } else {
//         toast.error(data.message)
//     }
//   }
//    catch (error){
//         toast.error(error.message)
//    }

  
//   };

//   return (
//     <div
//       className=" flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xlpx-40 pt-30 
//                         text-gray-700 dark:text-white "
//     >
//       <Title
//         title="reach out ot us"
//         desc="from strategy to execution, we craft digital solution that move your business forword"
//       />

//       <form className="grid sm:grid-cols-2 sm:gap-5 max-w-2xl w-full">
//         <div>
//           <p className="mb-2 text-sm font-medium">Your name</p>
//           <div
//             className="flex pl-3 rounded-lg border border-gray-300 
//                             dark:boder-gray-600"
//           >
//             <img src={assets.person_icon} alt="" />
//             <input
//               type="text"
//               placeholder="Enter your Name"
//               className="w-full p-3 text-sm outline-none"
//             />
//           </div>
//         </div>

//         <div>
//           <p className="mb-2 text-sm font-medium">Email id</p>
//           <div
//             className="flex pl-3 rounded-lg border border-gray-300 
//                             dark:boder-gray-600"
//           >
//             <img src={assets.email_icon} alt="" />
//             <input
//               type="email"
//               required
//               placeholder="Enter your email"
//               className="w-full p-3 text-sm outline-none"
//             />
//           </div>
//         </div>

//         <div className="sm:col-span-2 ">
//           <p className="mb-2 text-sm font-medium ">Message </p>
//           <textarea
//             rows={8}
//             placeholder="Enter your message"
//             className="
//             w-full p-3 text-sm outline-none rounded-lg boder border-gray-300  dark:border-gray-600 "
//             id=""
//           ></textarea>
//         </div>

//         <button
//           type="submit"
//           className="w-max flex gap-2 bg-primary text-white text text-sm px-10 py-3 rounded-full 
//             cursor-pointer hovr;SCALE-130 Transition-all"
//         >
//           Sumbit <img src={assets.arrow_icon} />
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ContactUs;







import React from "react";
import Title from "./Title";
import assets from "../assets/assets";
import toast from "react-hot-toast";

const ContactUs = () => {

  const onSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target); // ✅ fixed

    formData.append("access_key", "dbc74ef2-0a27-43cc-b1f7-1bbdf41c10ca");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Thank you for your submission!");
        event.target.reset();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white">
      
      <Title
        title="Reach out to us"
        desc="From strategy to execution, we craft digital solutions that move your business forward"
      />

      {/* ✅ onSubmit added */}
      <form onSubmit={onSubmit} className="grid sm:grid-cols-2 sm:gap-5 max-w-2xl w-full">

        <div>
          <p className="mb-2 text-sm font-medium">Your name</p>
          <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
            <img src={assets.person_icon} alt="" />
            <input
              type="text"
              name="name"   // ✅ important
              required
              placeholder="Enter your Name"
              className="w-full p-3 text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">Email id</p>
          <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
            <img src={assets.email_icon} alt="" />
            <input
              type="email"
              name="email"  // ✅ important
              required
              placeholder="Enter your email"
              className="w-full p-3 text-sm outline-none"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Message</p>
          <textarea
            rows={8}
            name="message" // ✅ important
            required
            placeholder="Enter your message"
            className="w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-105 transition-all"
        >
          Submit <img src={assets.arrow_icon} alt="" />
        </button>

      </form>
    </div>
  );
};

export default ContactUs;