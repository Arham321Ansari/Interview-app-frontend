import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as faceapi from "face-api.js";
import { useRef } from "react";


function Interview() {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion,setCurrentQuestion] = useState(0);
  const [answers,setAnswers] = useState([]);
  const [answer,setAnswer] = useState("");
  const navigate = useNavigate();
  const [listening,setListening] = useState(false);
  const [timeLeft, setTimeLeft] = useState(35);
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const videoRef = useRef();
  const [faceDetected, setFaceDetected] = useState(false);
  let recognition;
  
  if("webkitSpeechRecognition" in window){
    recognition = new window.webkitSpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
  }

  const startListening = ()=>{
    if(!recognition){
      alert("speech recognition is not supported");
      return;
    }
    setListening(true);
    recognition.start();
    recognition.onresult = (event) => {
    let finalTranscript = "";

  for (let i = event.resultIndex; i < event.results.length; i++) {
    if (event.results[i].isFinal) {
      finalTranscript += event.results[i][0].transcript;
    }
  }

  if (finalTranscript) {
    setAnswer(prev => prev ? prev + " " + finalTranscript : finalTranscript);
  }

  };

  recognition.onerror = (event) => {
    console.error(event.error);
  };
  recognition.onend = () => {
  setListening(false);
  };
  };


  const stopListening = () => {
  setListening(false);
  recognition.stop();
};
 //ai speak
 const speakText = (text) => {
  if (!window.speechSynthesis) {
    alert("Speech not supported");
    return;
  }

  const speak = () => {
    const voices = window.speechSynthesis.getVoices();

    const speech = new SpeechSynthesisUtterance(text);

    // pick a valid voice
    speech.voice = voices.find(v => v.lang.includes("en")) || voices[0];

    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.cancel(); // stop previous
    window.speechSynthesis.speak(speech);
  };

  // 🔥 IMPORTANT: wait until voices are loaded
  if (window.speechSynthesis.getVoices().length === 0) {
    window.speechSynthesis.onvoiceschanged = speak;
  } else {
    speak();
  }
};
//camera

useEffect(() => {
  let interval;

  const startVideo = async () => {
    try {
      // 1. Get the stream
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      // 2. Load Models (Make sure these are in /public/models)
      console.log("Loading models...");
      await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
      console.log("Models loaded!");

      // 3. Setup Detection Loop
      interval = setInterval(async () => {
        // Only detect if video is playing and ready
        if (videoRef.current && videoRef.current.readyState === 4 && !videoRef.current.paused) {
          const detections = await faceapi.detectAllFaces(
            videoRef.current,
            new faceapi.TinyFaceDetectorOptions()
          );
          
          setFaceDetected(detections.length > 0);
        }
      }, 1000); // 1 second is enough for a simple check

    } catch (err) {
      console.error("Initialization failed:", err);
    }
  };

  startVideo();

  return () => {
    clearInterval(interval);
    // Cleanup: Stop the camera tracks when component unmounts
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
    }
  };
}, []);

//  const speakText = (text) => {
//   window.speechSynthesis.cancel();
//   const speech = new SpeechSynthesisUtterance(text);
//   const voices = window.speechSynthesis.getVoices();
//   if (voices.length > 0) {
//     speech.voice = voices.find(v => v.lang === "en-IN") || voices[0];
//   }
//   speech.lang = "en-IN";
//   speech.rate = 1;     // speed (0.5 slow - 2 fast)
//   speech.pitch = 0.8;    // voice tone
//   speech.volume = 1;

//   window.speechSynthesis.speak(speech);
// };
//timer
useEffect(() => {
  if (timeLeft === 0) {
    handleNext(); // auto move next
    stopListening();
    return;
  }

  const timer = setTimeout(() => {
    setTimeLeft(prev => prev - 1);
  }, 1000);

  return () => clearTimeout(timer);
}, [timeLeft]);




useEffect(() => {
  if (questions.length > 0) {
    speakText(questions[currentQuestion]);
  }
  setTimeLeft(45)
}, [questions,currentQuestion]);
    //bring question from backend
    useEffect(()=>{
      const field = localStorage.getItem("field");
      const difficulty = localStorage.getItem("difficulty");

        fetch("https://mockify-interview-app.onrender.com/api/interview/questions",{
          method: "Post",
          headers: {
                "Content-Type": "application/json"
            },
          body: JSON.stringify({
            field,
            difficulty
          })
        })
        .then(res => res.json())
        .then(data => setQuestions(data))
        .catch(error => console.log(error));

    },[]);
    const generateFollowup = async(question,answer)=>{
      const res = await fetch("https://mockify-interview-app.onrender.com/api/interview/followup",{
        method:"Post",
        headers:{
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
              question,
              answer
            })
      })
      const data = await res.json();
      return data.followup;
    }
  const handleNext = async()=>{
    const updateAnswer = [...answers,answer];
    setAnswers(updateAnswer);
    setAnswer("");
    const currentQ = questions[currentQuestion];
    if(questions.length<8){
      const followup = await generateFollowup(currentQ,answer);

      setQuestions([...questions,followup]);
    }
    
    

    if(currentQuestion<questions.length-1){
        setCurrentQuestion(currentQuestion+1);
    }
    else{

        const userId = localStorage.getItem("userId");
        const field = localStorage.getItem("field");
        await fetch("https://mockify-interview-app.onrender.com/api/interview/submit",{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userId,
                questions,
                answers: updateAnswer,
                field
            })
        });
        alert("Interview Completed");
        navigate('/dashboard');
        
    }
  };
  if(questions.length===0){
    return <h2>Loading....</h2>
  }
   return (
//     <div>
//       <h2>Interview page</h2>
//       <h3>Question {currentQuestion+1} of {questions.length}</h3>
//       <p>{questions[currentQuestion]}</p>
//       <textarea cols="60" rows="6" placeholder="Type answer here..." value={answer} onChange={(e)=>setAnswer(e.target.value)}/>
//        <br /> <br />
//        <br/><br/>

//         <button onClick={startListening}>
//           🎤 Start Speaking
//         </button>

//         <button onClick={stopListening}>
//           ⏹ Stop
//         </button>
//         <button onClick={() => speakText(questions[currentQuestion])}>
//   🔊 Repeat Question
// </button>
// <h3>⏱ Time Left: {timeLeft}s</h3>
// <div style={{ width: "100%", background: "#ddd", height: "10px" }}>
//   <div 
//     style={{
//       width: `${progress}%`,
//       height: "10px",
//       background: "green",
//       transition: "0.3s"
//     }}
//   ></div>
// </div>

//         <p>{listening ? "Listening..." : "Mic Off"}</p>
//         <hr />
//        <button onClick={handleNext}>{currentQuestion===questions.length-1? "Submit Interview": "Next Question"}</button> 

//     </div>
<div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black 
                flex items-center justify-center px-4 sm:px-6 md:px-8 py-6 text-white">

  <div className="w-full max-w-2xl bg-zinc-900/80 backdrop-blur-xl 
                  border border-zinc-800 rounded-2xl sm:rounded-3xl 
                  p-5 sm:p-6 md:p-8 shadow-2xl shadow-black/50">

    {/* Header */}
    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-2">
      Interview
    </h2>

    <h3 className="text-sm sm:text-base text-center text-zinc-400 mb-4">
      Question {currentQuestion + 1} of {questions.length}
    </h3>

    {/* Question */}
    <p className="text-base sm:text-lg md:text-xl font-medium 
                  bg-black/40 border border-zinc-800 
                  rounded-xl p-4 mb-5">
      {questions[currentQuestion]}
    </p>

    {/* Answer Box */}
    <textarea
      placeholder="Type your answer here..."
      value={answer}
      onChange={(e) => setAnswer(e.target.value)}
      className="w-full h-28 sm:h-32 md:h-36 
                 p-3 sm:p-4 rounded-xl 
                 bg-black/50 border border-zinc-700 
                 text-white placeholder-zinc-500 
                 focus:outline-none focus:ring-2 focus:ring-zinc-500 
                 resize-none mb-4"
    />

    {/* Controls */}
    <div className="flex flex-wrap gap-2 sm:gap-3 justify-center mb-4">

      <button 
        onClick={startListening}
        className="px-3 sm:px-4 py-2 rounded-lg 
                   bg-zinc-800 hover:bg-zinc-700 
                   text-xs sm:text-sm font-semibold transition">
        🎤 Start
      </button>

      <button 
        onClick={stopListening}
        className="px-3 sm:px-4 py-2 rounded-lg 
                   bg-zinc-800 hover:bg-zinc-700 
                   text-xs sm:text-sm font-semibold transition">
        ⏹ Stop
      </button>

      <button 
        onClick={() => speakText(questions[currentQuestion])}
        className="px-3 sm:px-4 py-2 rounded-lg 
                   bg-zinc-800 hover:bg-zinc-700 
                   text-xs sm:text-sm font-semibold transition">
        🔊 Repeat
      </button>
    </div>

    {/* Timer */}
    <div className="text-center mb-2 text-sm sm:text-base font-medium">
      ⏱ Time Left: <span className="text-zinc-300">{timeLeft}s</span>
    </div>

    {/* Progress Bar */}
    <div className="w-full bg-zinc-800 rounded-full h-2 mb-4 overflow-hidden">
      <div 
        className="h-2 bg-zinc-400 transition-all duration-300"
        style={{ width: `${progress}%` }}
      ></div>
    </div>

    {/* Status */}
    <p className="text-center text-xs sm:text-sm mb-4 text-zinc-400">
      {listening ? "🎙 Listening..." : "🔇 Mic Off"}
    </p>

    <hr className="border-zinc-800 mb-4" />

    {/* Next Button */}
    <button 
      onClick={handleNext}
      className="w-full py-3 sm:py-4 rounded-xl 
                 bg-white text-black hover:bg-zinc-200
                 text-sm sm:text-base md:text-lg font-bold 
                 transition shadow-lg">
      {currentQuestion === questions.length - 1 
        ? "Submit Interview" 
        : "Next Question"}
    </button>
        <div className="flex flex-col items-center justify-center gap-4">

  {/* Video Container */}
  <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md 
                  aspect-video bg-black rounded-xl overflow-hidden 
                  border border-zinc-800 shadow-lg">

    <video
      ref={videoRef}
      autoPlay
      muted
      className="w-full h-full object-cover"
    />

    {/* Overlay when face not detected */}
    {!faceDetected && (
      <div className="absolute inset-0 flex items-center justify-center 
                      bg-black/70 backdrop-blur-sm">
        <p className="text-red-400 text-sm sm:text-base font-semibold animate-pulse">
          ⚠️ Face not detected
        </p>
      </div>
    )}
  </div>

  {/* Status Indicator */}
  <div className="text-sm sm:text-base font-medium">
    {faceDetected ? (
      <span className="text-green-400">✅ Face Detected</span>
    ) : (
      <span className="text-red-400">❌ No Face</span>
    )}
  </div>

</div>
  </div>
</div>
  )
}

export default Interview;