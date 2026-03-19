import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();
    const [field,setField] = useState("");
    const [name,setname] = useState("");
    const [difficulty,setDifficulty] = useState("");
    const [totalInterviews, setTotalInterviews] = useState(0);
    const [interviews,setInterviews] = useState([]);
    useEffect(()=>{
      const userId = localStorage.getItem("userId");

        fetch(`https://mockify-interview-app.onrender.com/api/interview/history/${userId}`)
        .then(res => res.json())
        .then(data => setInterviews(data))
        .catch(err => console.log(err));

        setTotalInterviews(interviews.length)
    })
    const startInterview = ()=>{
      if(!field){
        alert("Please Select the Interview Field !!");
        return ;
      }
      if(!difficulty){
        alert("Please select the difficulty level!!");
        return;
      }
      localStorage.setItem("field",field);
      localStorage.setItem("difficulty",difficulty);
        navigate('/interview');
    }
  return (
    // <div style={{padding:'40px'}}>
    //   <h2>Dashboard page</h2>
    //   <h3>Welcome Interview practice</h3>
    //   <select value={field} onChange={(e)=>setField(e.target.value)}>
    //     <option value="">Choose Field</option>
    //     <option value="frontend">Frontend Developer</option>
    //     <option value="backend">Backend Developer</option>
    //     <option value="fullstack">Full Stack Developer</option>
    //     <option value="ask as a hr of company for any">HR Round</option>
    //     <option value="business analyst">Business Analyst</option>
    //   </select>
    //   <select value={difficulty} onChange={(e)=>setDifficulty(e.target.value)}>
    //     <option value="">Choose difficulty</option>
    //     <option value="Beginner">Beginner</option>
    //     <option value="Intermediate">Intermediate</option>
    //     <option value="Advance">Advance</option>
    //   </select>
    //   <br /> <br />
    //   <div style={{marginTop: "30px"}}>
    //     <button onClick={startInterview} style={{
    //         padding: "12px 24px",
    //         fontSize: "16px",
    //         backgroundColor: "#4CAF50",
    //         color: "white",
    //         border: "none",
    //         borderRadius: "6px",
    //         cursor: "pointer"
    //     }}>Start Interview</button>
    //     <button onClick={()=>navigate("/history")}
    //     style={{
    //         padding: "12px 24px",
    //         fontSize: "16px",
    //         backgroundColor: "#a5af4c",
    //         color: "white",
    //         border: "none",
    //         borderRadius: "6px",
    //         cursor: "pointer"
    //     }}
    //       >View Interview history</button>

    //   </div>
      
    //   <div style={{marginTop:"40px"}}>
    //     <h3>Interview History</h3>
    //     <p>No Interview</p>
    //   </div>
    // </div>

    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 
                text-white pt-28 sm:pt-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">

  {/* Subtle Background */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl"></div>
  </div>

  {/* Header */}
  <div className="absolute top-6 left-6 z-20">
    <div className="flex items-center gap-3 bg-slate-800/60 backdrop-blur-lg border border-slate-700 
                    rounded-xl px-5 py-3 shadow-lg">
      <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
        <span className="font-bold">M</span>
      </div>
      <div>
        <h1 className="text-xl font-bold">Mockify</h1>
        <p className="text-xs text-indigo-300">AI Interview Coach</p>
      </div>
    </div>
  </div>

  {/* Hero Section */}
  <div className="max-w-7xl mx-auto mb-24">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

      {/* Left */}
      <div>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
          Master Your Interviews
        </h2>

        <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 mb-6 shadow-lg">
          <p className="text-lg sm:text-xl italic text-white/80 overflow-hidden whitespace-nowrap border-r-2 border-white 
              w-fit animate-typing">
            "Practice makes perfect. Mockify makes you interview-ready."
          </p>
          <p className="text-indigo-400 mt-3 font-semibold">— Mockify AI</p>
        </div>

        <p className="text-lg text-white/70">
          AI-powered mock interviews with real-time feedback
        </p>
      </div>

      {/* Right Image */}
      <div>
        <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 shadow-lg">
          <img 
            src="https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg"
            alt="Interview"
            className="rounded-xl w-full h-80 object-cover"
          />
        </div>
      </div>

    </div>
  </div>

  {/* Controls */}
  <div className="max-w-5xl mx-auto mb-20">
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-8 shadow-lg">

      <div className="grid md:grid-cols-2 gap-6 mb-8">

        {/* Field */}
        <div>
          <label className="block text-sm text-indigo-300 mb-2">Field</label>
          <select 
            value={field} 
            onChange={(e)=>setField(e.target.value)}
            className="w-full p-4 bg-slate-900 border border-slate-600 rounded-xl 
                       text-white focus:ring-2 focus:ring-indigo-500">
            <option value="">Select Field</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="fullstack">Full Stack</option>
            <option value="ask as a hr of company for any">HR Round</option>
            <option value="business analyst">Business Analyst</option>
          </select>
        </div>

        {/* Difficulty */}
        <div>
          <label className="block text-sm text-indigo-300 mb-2">Difficulty</label>
          <select 
            value={difficulty} 
            onChange={(e)=>setDifficulty(e.target.value)}
            className="w-full p-4 bg-slate-900 border border-slate-600 rounded-xl 
                       text-white focus:ring-2 focus:ring-indigo-500">
            <option value="">Select</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advance">Advance</option>
          </select>
        </div>

      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">

        <button 
          onClick={startInterview}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 
                     py-4 rounded-xl font-semibold shadow-md hover:shadow-lg 
                     transition">
          Start Interview
        </button>

        <button 
          onClick={() => navigate("/history")}
          className="flex-1 bg-slate-700 hover:bg-slate-600 
                     py-4 rounded-xl font-semibold shadow-md hover:shadow-lg 
                     transition">
          View History
        </button>

      </div>

    </div>
  </div>

  {/* Stats */}
  <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 mb-16">

    <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 text-center">
      <h4 className="text-3xl font-bold">{totalInterviews}</h4>
      <p className="text-indigo-300 text-sm mt-2">Interviews Done</p>
    </div>

    <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 text-center">
      <h4 className="text-3xl font-bold">0%</h4>
      <p className="text-indigo-300 text-sm mt-2">Success Rate</p>
    </div>

  </div>

  {/* History */}
  <div className="max-w-5xl mx-auto">
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-10 text-center">

      <h3 className="text-2xl font-bold mb-4">Interview History</h3>

      <p className="text-white/60 mb-6">
        Your practice sessions will appear here
      </p>

      <div className="py-16 border border-dashed border-slate-600 rounded-xl">
        <p className="text-white/50 text-lg">
          No interviews yet 🚀
        </p>
      </div>

    </div>
  </div>

</div>
  )
}

export default Dashboard;