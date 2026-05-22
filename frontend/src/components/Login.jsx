// import React, { useContext } from "react";
// import { set, useForm } from "react-hook-form";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router";
// import { setToggle } from "../features/toggleSlice";
// import { setUser } from "../features/authSlice";

// const Login = () => {
//   const dispatch = useDispatch();
//   let navigate = useNavigate();
//   let {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm();

//   let LSD = JSON.parse(localStorage.getItem("reg user"));

//   const formSubmit = (data) => {
//     let user = LSD.find(
//       (val) => val.email === data.email && val.password === data.password
//     );
//     localStorage.setItem("log user", JSON.stringify(user));
//     dispatch(setUser(user));

//     alert("user logged in");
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
//             Sign in
//           </button>
//         </form>

//         {/* Footer text */}
//         <p className="mt-6 text-center text-xs text-slate-500">
//           Don&apos;t have an account?{" "}
//           <button
//             onClick={() => dispatch(setToggle(false))}
//             className="text-sky-400 hover:text-sky-300 font-medium"
//           >
//             Create one
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;
import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../features/authSlice";

const Login = ({ setToggle }) => {
  let dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      let res = await axios.post("http://localhost:3000/api/auth/login", data, {
        withCredentials: true,
      });
      if (res) {
        console.log(res.data.user);
        dispatch(addUser(res.data.user));
        navigate("/home");
      }
    } catch (error) {
      console.log("error in login", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Welcome Back
          </h2>
          <p className="mt-2 text-sm text-gray-600">Sign in to your account</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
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
                  message: "Please enter a valid email",
                },
              })}
              className={`w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 ease-in-out ${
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

          {/* Password Field */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                className={`w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 ease-in-out ${
                  errors.password ? "border-red-500 ring-1 ring-red-500" : ""
                }`}
                placeholder="Enter your password"
              />
            </div>
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </label>
            <a
              href="#"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
            >
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-xl text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Sign In
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <a
              onClick={() => setToggle((prev) => !prev)}
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              Create account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;