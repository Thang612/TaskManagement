import { useState, useEffect } from 'react';
import Bg_natural from "./Assets/bg_natural.jpg"
import 'animate.css';
import TaskLists from './Component/TaskList';
import { ToastContainer } from 'react-toastify';
import PlayerMusic from './Component/PlayerMusic';
import SimpleClock from './Component/SimpleClock';
import CountdownTimer from './Component/SimpleClock';
import PomodoroTimer from './Component/SimpleClock';

function App() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    // Hàm để xác định lời chào dựa trên giờ hiện tại
    const determineGreeting = () => {
      const date = new Date();
      const hour = date.getHours();
      let greetingMessage = "";

      if (hour >= 5 && hour < 11) {
        greetingMessage = "Good Morning, Thắng!";
      }
      else if (hour >= 11 && hour < 18) {
        greetingMessage = "Good Afternoon, Thắng!";
      }
      else if (hour >= 18 && hour <= 23) {
        greetingMessage = "Good Evening, Thắng!";
      }
      else {
        greetingMessage = "Good Night, Thắng!";
      }

      setGreeting(greetingMessage);
    };

    // Gọi hàm lần đầu tiên khi component được mount
    determineGreeting();
  }, []);

  return (
    <>
<div className="App overflow-hidden w-full h-screen py-6 bg-cover bg-center " style={{ backgroundImage: `url(${Bg_natural})` }}>
    <div className="container h-full mx-auto 
        grid grid-cols-3 grid-rows-3 gap-4  
        bg-white/30 backdrop-blur-md shadow-sm shadow-gray-600 rounded-2xl p-9">
        
        {/* Cột 1 & 2 (Chiếm 2/3 màn hình ngang) */}
        <div className="row-span-3 col-span-2 flex flex-col justify-between">
            {/* Header / Greeting */}
            <div>
                <h1 className="w-full text-2xl">{greeting}</h1>
            </div>
            
            {/* Task List (Phần giữa) */}
            <TaskLists/>
            
            {/* Music Player (Phần dưới) */}
            <div>
                <PlayerMusic/>
            </div>
        </div>
        
        {/* Cột 3, Hàng 1 (Timer) */}
        <div className="col-start-3 row-span-3">
            <PomodoroTimer/>
        </div>
        
      
        
    </div>
</div>

      <ToastContainer />
    </>
  );
}

export default App;