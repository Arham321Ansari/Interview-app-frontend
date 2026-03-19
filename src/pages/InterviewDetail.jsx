import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function InterviewDetail(){
    const {id} = useParams();
    const [interviews,setInterviews] = useState(null);
    useEffect(()=>{
        fetch(`https://mockify-interview-app.onrender.com/api/interview/detail/${id}`)
        .then(res=>res.json())
        .then(data=>setInterviews(data))
        .catch((err)=>console.error(err));
    },[id]);

    if(!interviews){
        return(
            <h2>Loading...</h2>
        )
    }
    return (
        // <div>
        //     <h2>Interview Details</h2>
        //     {
        //         interviews.questions.map((q,index)=>(
        //             <div key={index}>
        //                 <h4>Questions {index+1}</h4>
        //                 <p>{q}</p>
        //                 <h4>Answers</h4>
        //                 <p>{interviews.answers[index]}</p>
        //                 <h3>Ai Feedback</h3>
        //                 <p>{interviews.aiFeedback}</p>
        //                 <hr />
        //             </div>
        //         ))
        //     }
        // </div>
        <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black 
                text-white px-4 sm:px-6 md:px-10 py-6">

  {/* Heading */}
  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6">
    Interview Details
  </h2>

  {/* Content */}
  <div className="max-w-4xl mx-auto space-y-6">

    {interviews.questions.map((q, index) => (
      <div 
        key={index}
        className="bg-zinc-900/80 backdrop-blur-md border border-zinc-800 
                   rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 
                   shadow-lg hover:shadow-xl transition-all duration-300"
      >

        {/* Question */}
        <h4 className="text-sm sm:text-base text-zinc-400 mb-1">
          Question {index + 1}
        </h4>
        <p className="text-base sm:text-lg font-medium mb-4 
                      bg-black/40 p-3 rounded-lg border border-zinc-800">
          {q}
        </p>

        {/* Answer */}
        <h4 className="text-sm sm:text-base text-zinc-400 mb-1">
          Your Answer
        </h4>
        <p className="text-sm sm:text-base mb-4 text-zinc-300 
                      bg-black/40 p-3 rounded-lg border border-zinc-800">
          {interviews.answers[index]}
        </p>

        {/* AI Feedback */}
        <h4 className="text-sm sm:text-base text-zinc-400 mb-1">
          AI Feedback
        </h4>
        <p className="text-sm sm:text-base text-zinc-300 
                      bg-black/40 p-3 rounded-lg border border-zinc-800">
          {interviews.aiFeedback}
        </p>

      </div>
    ))}

  </div>
</div>
    )
}
export default InterviewDetail;