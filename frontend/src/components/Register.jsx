// import React, { useContext, useState } from "react";
// import { useForm } from "react-hook-form";
// import { useDispatch } from "react-redux";
// import { setToggle } from "../features/toggleSlice";

// const Register = () => {
//   const [regUsers, setRegUsers] = useState(
//     () => JSON.parse(localStorage.getItem("reg user")) || []
//   );
//   const dispatch = useDispatch();
//   let {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm();

//   const formSubmit = (data) => {
//     let arr = [...regUsers, data];
//     setRegUsers(arr);
//     localStorage.setItem("reg user", JSON.stringify(arr));
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center px-4">
//       <div className="w-full max-w-md bg-slate-900 border border-white/10 shadow-xl rounded-2xl p-8 backdrop-blur">
//         {/* Logo / Brand */}
//         <div className="flex flex-col items-center gap-2 mb-8">
//           <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-indigo-500 via-sky-500 to-emerald-400 flex items-center justify-center text-white font-bold text-xl">
//             A
//           </div>
//           <h2 className="text-xl font-semibold text-white tracking-tight">
//             Welcome back
//           </h2>
//           <p className="text-sm text-slate-400">
//             Sign in to continue to your dashboard
//           </p>
//         </div>

//         <form onSubmit={handleSubmit(formSubmit)} className="space-y-6">
//           <div className="space-y-2">
//             <label
//               htmlFor="name"
//               className="text-sm font-medium text-slate-200"
//             >
//               Name
//             </label>
//             <input
//               {...register("name", { required: true })}
//               id="name"
//               type="text"
//               autoComplete="name"
//               placeholder="John doe"
//               className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
//             />
//           </div>
//           {/* Email */}
//           <div className="space-y-2">
//             <label
//               htmlFor="email"
//               className="text-sm font-medium text-slate-200"
//             >
//               Email
//             </label>
//             <input
//               {...register("email", { required: true })}
//               id="email"
//               type="email"
//               autoComplete="email"
//               placeholder="you@example.com"
//               className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
//             />
//           </div>

//           {/* Password */}
//           <div className="space-y-2">
//             <div className="flex items-center justify-between">
//               <label
//                 htmlFor="password"
//                 className="text-sm font-medium text-slate-200"
//               >
//                 Password
//               </label>
//               <button
//                 type="button"
//                 className="text-xs text-sky-400 hover:text-sky-300"
//               >
//                 Forgot password?
//               </button>
//             </div>
//             <input
//               {...register("password", { required: true })}
//               id="password"
//               type="password"
//               autoComplete="current-password"
//               placeholder="••••••••"
//               className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-sky-500/30 hover:shadow-sky-500/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 focus:ring-offset-slate-900 transition"
//           >
//             Sign up
//           </button>
//         </form>

//         {/* Footer text */}
//         <p className="mt-6 text-center text-xs text-slate-500">
//           Already have an account?{" "}
//           <button
//             onClick={() => dispatch(setToggle(true))}
//             className="text-sky-400 hover:text-sky-300 font-medium"
//           >
//             Login
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Register;
import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addUser } from "../features/authSlice";

const Register = ({ setToggle }) => {
  let dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      let res = await axios.post(
        "http://localhost:3000/api/auth/register",
        data,
        {
          withCredentials: true,
        }
      );
      if (res) {
        console.log(res.data.user);
        dispatch(addUser(res.data.user));
      }
    } catch (error) {
      console.log("error in reg", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Create Account
          </h2>
          <p className="mt-2 text-sm text-gray-600">Join us today</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {/* Name Field */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Full Name
            </label>
            <input
              id="name"
              type="text"
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
              })}
              className={`w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out ${
                errors.name ? "border-red-500 ring-1 ring-red-500" : ""
              }`}
              placeholder="Enter your full name"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
              className={`w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out ${
                errors.email ? "border-red-500 ring-1 ring-red-500" : ""
              }`}
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Mobile Field */}
          <div>
            <label
              htmlFor="mobile"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Mobile Number
            </label>
            <input
              id="mobile"
              type="tel"
              {...register("mobile", {
                required: "Mobile number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Please enter a valid 10-digit mobile number",
                },
              })}
              className={`w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out ${
                errors.mobile ? "border-red-500 ring-1 ring-red-500" : ""
              }`}
              placeholder="Enter your mobile number"
            />
            {errors.mobile && (
              <p className="mt-1 text-sm text-red-600">
                {errors.mobile.message}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              })}
              className={`w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out ${
                errors.password ? "border-red-500 ring-1 ring-red-500" : ""
              }`}
              placeholder="Create a password"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-xl text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Create Account
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <a
              onClick={() => setToggle((prev) => !prev)}
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;