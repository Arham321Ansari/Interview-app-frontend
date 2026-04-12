import { useState } from "react"
import API from '../services/api'
import { Router } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [verifyNum, setVerifyNum] = useState(0);
    const [typedNum, setTypedNum] = useState(-1);
    const [chk,setChk] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e)=>{
        e.preventDefault();
        if(chk==false){
          alert("user Not Verified");
          return;
        }

        try{
            
            const res = await API.post('/register',{
                name,
                email,
                password
            });
            alert("USer Registered Successfully ✅");
            navigate('/');


        }catch(error){
            alert(error, "Registration failed");
        }
    }
    const handleSend = (e)=>{
      e.preventDefault();
      const newNum = Math.floor(1000 + Math.random()*9000);
      setVerifyNum(newNum);
      const user_email = email
      emailjs.send(
        "service_jizz46j",
        "template_64sv31m",
        {
          to_email: user_email,
          message: newNum
        },
        "OoTE_fUfZaodIqpYv"
      );
      alert("OTP send check your mail");

    }
    const handleVerify = (e)=>{
      e.preventDefault();
      if(Number(typedNum)===Number(verifyNum)){
        setChk(true);
        alert("Verified ✅");
      }
      else{
        alert("Wrong OTP ❗❗")
      }
    }
    

  return (
    // <div>
    //   <h2>Register page</h2>
    //   <form onSubmit={handleSubmit}>
    //     <input type="text" placeholder="Name" onChange={(e)=> setName(e.target.value)} /> <br/> <br/>
    //     <input type="password" placeholder="Password" onChange={(e)=> setPassword(e.target.value)} /><br/><br/>
    //     <input type="email" placeholder="Email" onChange={(e)=> setEmail(e.target.value)} /> <br/><br/>
    //     <button type="submit">Register</button>
    //   </form>
    // </div>

    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-950 
                flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 lg:p-12
                relative overflow-hidden">
      
  {/* Background */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-400/30 to-cyan-400/30 rounded-full blur-3xl animate-pulse delay-500"></div>
  </div>

  {/* Card */}
  <div className="relative z-10 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl
                  bg-white/10 backdrop-blur-2xl border border-white/20 
                  rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 shadow-2xl shadow-black/30
                  hover:shadow-indigo-500/20 transition-all duration-500">
    
    {/* Header */}
    <div className="text-center mb-8 sm:mb-10 md:mb-12">
      <div className="inline-flex items-center gap-3 mb-4">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl shadow-lg flex items-center justify-center">
          <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
        </div>
      </div>
      
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black 
                     bg-gradient-to-r from-white via-indigo-100 to-cyan-100 
                     bg-clip-text text-transparent mb-3">
        Create Account
      </h2>
      <p className="text-lg sm:text-xl text-white/80 font-medium">
        Join Mockify - it's free!
      </p>
    </div>

    {/* Form */}
    <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6 md:space-y-7">
      
      {/* INPUT FIXED */}
      <div className="relative group">
        <input 
          type="text" 
          placeholder="Full Name" 
          value={name}
          onChange={(e)=> setName(e.target.value)}
          className="relative z-10 w-full p-4 sm:p-5 text-lg sm:text-xl 
                     bg-white/10 backdrop-blur-sm 
                     border border-white/20 rounded-2xl 
                     text-white placeholder-white/50
                     focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/20 
                     focus:outline-none"
          required
        />
      </div>

      <div className="relative group">
        <input 
          type="email" 
          placeholder="Email Address" 
          value={email}
          onChange={(e)=> setEmail(e.target.value)}
          className="relative z-10 w-full p-4 sm:p-5 text-lg sm:text-xl 
                     bg-white/10 backdrop-blur-sm 
                     border border-white/20 rounded-2xl 
                     text-white placeholder-white/50
                     focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/20 
                     focus:outline-none"
          required
        />
        <br /><br />
         <button 
            type="button" 
            onClick={handleSend}
            className="w-full bg-gradient-to-r from-indigo-500 to-cyan-500 
                      hover:from-indigo-600 hover:to-cyan-600
                      text-white py-3 sm:py-4 text-lg font-semibold 
                      rounded-xl shadow-lg hover:shadow-indigo-500/30
                      transition-all duration-300 hover:-translate-y-1">
            Send OTP
          </button>
          <br /><br />
        <input 
          type="number"
          placeholder="Enter OTP"
          onChange={(e)=>setTypedNum(Number(e.target.value))}
          className="w-full p-4 text-lg 
                    bg-white/10 backdrop-blur-sm 
                    border border-white/20 rounded-xl 
                    text-white placeholder-white/50
                    focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 
                    focus:outline-none text-center tracking-widest"
        />
        <br /><br />
        <button 
          type="button"
          onClick={handleVerify}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 
                    hover:from-green-600 hover:to-emerald-600
                    text-white py-3 sm:py-4 text-lg font-semibold 
                    rounded-xl shadow-lg hover:shadow-green-500/30
                    transition-all duration-300 hover:-translate-y-1">
          Verify OTP
        </button>
      </div>

      <div className="relative group">
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e)=> setPassword(e.target.value)}
          className="relative z-10 w-full p-4 sm:p-5 text-lg sm:text-xl 
                     bg-white/10 backdrop-blur-sm 
                     border border-white/20 rounded-2xl 
                     text-white placeholder-white/50
                     focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/20 
                     focus:outline-none"
          required
        />
      </div>

      {/* Button */}
      <button 
        type="submit"
        className="w-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 
                   hover:from-indigo-600 hover:via-blue-600 hover:to-cyan-600
                   text-white py-4 sm:py-5 md:py-6 px-8 text-lg sm:text-xl md:text-2xl 
                   font-black rounded-2xl shadow-2xl hover:shadow-indigo-500/40
                   transition-all duration-500 hover:-translate-y-2"
      >
        Get Started Free
      </button>
    </form>

    {/* Footer */}
    <p className="text-center mt-8 sm:mt-10 text-sm sm:text-base text-white/70">
      Already have an account?{' '}
      <button onClick={() => navigate("/")} className="text-indigo-300 hover:text-white font-bold hover:underline">
        Sign In
      </button>
    </p>
  </div>
</div>
  )
}

export default Register