import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
// import styles from "./Login.module.css"
function Login() {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();
    const handleLogin = async (e)=>{
        e.preventDefault();
        try{
            const res = await API.post('/login',{
                email,
                password
            });
            const token = res.data.token;
            const userId = res.data.user.id;
            localStorage.setItem("token", token);
            localStorage.setItem("userId", userId);
            alert(`Login Successfully !!${userId}`);
            navigate('/dashboard');
        }catch(error){
            alert(error, "Login failed!!");
        }
    }

  return (
    // <div>
    //   <h2>Login page</h2>
    //   <form onSubmit={handleLogin}>
    //     <input type="email" placeholder="E-mail" onChange={(e)=> setEmail(e.target.value)}/> <br /><br />
    //     <input type="password" placeholder="Password" onChange={(e)=> setPassword(e.target.value)}/> <br /><br />
    //     <button type="submit">Login</button>
    //   </form>
    // </div>
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-950 
                flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 lg:p-10
                text-white">
      
  {/* Login Card */}
  <div className="w-full max-w-sm sm:max-w-md md:max-w-lg bg-slate-800/90 sm:bg-slate-800/95 
                  backdrop-blur-sm sm:backdrop-blur-xl 
                  rounded-2xl sm:rounded-3xl 
                  p-6 sm:p-8 md:p-10 lg:p-12 
                  shadow-xl sm:shadow-2xl border border-slate-700
                  animate-slide-up mx-auto
                  transform transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
    
    {/* Logo/Title */}
    <div className="text-center mb-6 sm:mb-8 md:mb-10">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black 
                     bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 
                     bg-clip-text text-transparent 
                     drop-shadow-lg">
        Welcome Back
      </h2>
      <p className="text-sm sm:text-base md:text-lg text-slate-300 mt-2 font-medium">
        Sign in to your account
      </p>
    </div>

    {/* Form */}
    <form onSubmit={handleLogin} className="space-y-4 sm:space-y-6">
      
      {/* Email Input */}
      <div>
        <input 
          type="email" 
          placeholder="Enter your email" 
          value={email}
          onChange={(e)=> setEmail(e.target.value)}
          className="w-full p-3 sm:p-4 md:p-5 text-base sm:text-lg 
                     border-2 border-slate-600 rounded-xl sm:rounded-2xl 
                     bg-slate-900/60 backdrop-blur-sm
                     text-white placeholder-slate-400
                     focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/20 
                     focus:outline-none focus:bg-slate-900 focus:shadow-xl
                     hover:border-indigo-400 hover:shadow-lg 
                     transition-all duration-300 hover:-translate-y-px"
          required
        />
      </div>

      {/* Password Input */}
      <div>
        <input 
          type="password" 
          placeholder="Enter your password" 
          value={password}
          onChange={(e)=> setPassword(e.target.value)}
          className="w-full p-3 sm:p-4 md:p-5 text-base sm:text-lg 
                     border-2 border-slate-600 rounded-xl sm:rounded-2xl 
                     bg-slate-900/60 backdrop-blur-sm
                     text-white placeholder-slate-400
                     focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/20 
                     focus:outline-none focus:bg-slate-900 focus:shadow-xl
                     hover:border-indigo-400 hover:shadow-lg 
                     transition-all duration-300 hover:-translate-y-px"
          required
        />
      </div>

      {/* Login Button */}
      <button 
        type="submit"
        className="w-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 
                   text-white py-3 sm:py-4 md:py-5 px-6 sm:px-8 
                   text-base sm:text-lg md:text-xl font-bold 
                   rounded-xl sm:rounded-2xl cursor-pointer 
                   shadow-lg hover:shadow-2xl hover:shadow-indigo-500/40
                   transition-all duration-300 
                   hover:-translate-y-2 active:translate-y-0 active:shadow-lg
                   relative overflow-hidden uppercase tracking-wide
                   group transform"
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
          Sign In
        </span>

        {/* Shine Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                       transform -skew-x-12 -translate-x-[100%] group-hover:translate-x-[100%] 
                       transition-transform duration-700 h-full w-1/3 origin-left"></div>
      </button>

      {/* Forgot Password */}
      <div className="text-center pt-4">
        <a href="#" className="text-sm sm:text-base text-indigo-400 hover:text-indigo-300 font-medium transition-colors duration-200">
          Forgot Password?
        </a>
      </div>
    </form>
  </div>

  {/* Footer */}
  <p className="mt-8 text-center text-slate-300 text-sm sm:text-base font-medium">
    Don't have an account? 
    <button onClick={()=> navigate('/register')} className="ml-1 text-indigo-400 font-bold hover:text-cyan-300 transition-colors duration-200">
      Sign Up
    </button>
  </p>
</div>
  )
}

export default Login