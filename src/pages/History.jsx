import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";

function History(){
    const [interviews,setInterviews] = useState([]);
    const navigate = useNavigate();

    useEffect(()=>{
        const userId = localStorage.getItem("userId");

        fetch(`https://mockify-interview-app.onrender.com/api/interview/history/${userId}`)
        .then(res => res.json())
        .then(data => setInterviews(data))
        .catch(err => console.log(err));
    },[]);

    return (
        // <div>
        //     <h2>Interview History</h2>
        //     {interviews.map((item,index)=>(
        //         <div key={index}>
        //             <p>Date: {new Date(item.createdAt).toLocaleDateString()}</p>
        //             <button onClick={()=> navigate(`/interview/${item._id}`)}>View Answers</button>
        //             <hr />
        //         </div>
        //     ))}
        // </div>
        <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black 
                text-white px-4 sm:px-6 md:px-10 py-6">

  {/* Heading */}
  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-center">
    Interview History
  </h2>

  {/* List */}
  <div className="max-w-3xl mx-auto space-y-4">
    
    {interviews.map((item, index) => (
      <div 
        key={index}
        className="bg-zinc-900/80 backdrop-blur-md border border-zinc-800 
                   rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 
                   shadow-lg hover:shadow-xl transition-all duration-300
                   flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
      >
        
        {/* Date */}
        <p className="text-sm sm:text-base text-zinc-300">
          📅 {new Date(item.createdAt).toLocaleDateString()}
        </p>

        {/* Button */}
        <button 
          onClick={() => navigate(`/interview/${item._id}`)}
          className="w-full sm:w-auto px-4 py-2 rounded-lg 
                     bg-white text-black font-semibold 
                     hover:bg-zinc-200 transition text-sm sm:text-base"
        >
          View Answers →
        </button>
      </div>
    ))}

  </div>
</div>
    )
}
export default History;