import React, { useState, useEffect, useMemo, useCallback } from 'react';

// --- Cấu hình thời gian mặc định (tính bằng giây) ---
const CONFIG = {
    WORK: 25 * 60, // 25 phút làm việc
    SHORT_BREAK: 5 * 60, // 5 phút nghỉ ngắn
    LONG_BREAK: 15 * 60, // 15 phút nghỉ dài
    CYCLES_BEFORE_LONG_BREAK: 4, // Sau 4 chu kỳ làm việc/nghỉ ngắn thì đến nghỉ dài
};

// --- Các trạng thái của Pomodoro ---
const PHASES = {
    WORK: 'WORK',
    SHORT_BREAK: 'SHORT_BREAK',
    LONG_BREAK: 'LONG_BREAK',
};

const PomodoroTimer = () => {
    const [currentPhase, setCurrentPhase] = useState(PHASES.WORK);
    const [workCycleCount, setWorkCycleCount] = useState(0);

    const [secondsRemaining, setSecondsRemaining] = useState(CONFIG.WORK);
    const [isRunning, setIsRunning] = useState(false); 

    const getPhaseDuration = useCallback((phase) => {
        switch (phase) {
            case PHASES.SHORT_BREAK:
                return CONFIG.SHORT_BREAK;
            case PHASES.LONG_BREAK:
                return CONFIG.LONG_BREAK;
            case PHASES.WORK:
            default:
                return CONFIG.WORK;
        }
    }, []);

    const moveToNextPhase = useCallback(() => {
        let nextPhase;
        let newCycleCount = workCycleCount;

        if (currentPhase === PHASES.WORK) {
            // Tăng số chu kỳ làm việc đã hoàn thành
            newCycleCount += 1;
            setWorkCycleCount(newCycleCount);

            // Quyết định chuyển sang Nghỉ ngắn hay Nghỉ dài
            if (newCycleCount % CONFIG.CYCLES_BEFORE_LONG_BREAK === 0) {
                nextPhase = PHASES.LONG_BREAK;
            } else {
                nextPhase = PHASES.SHORT_BREAK;
            }
        } else {
            // Sau khi nghỉ (ngắn/dài) thì quay lại Làm việc
            nextPhase = PHASES.WORK;
        }

        // Cập nhật state
        setCurrentPhase(nextPhase);
        setSecondsRemaining(getPhaseDuration(nextPhase));
        setIsRunning(true); // Bắt đầu đếm ngược ngay lập tức
        
        console.log(`Chuyển sang giai đoạn: ${nextPhase}. Chu kỳ làm việc đã hoàn thành: ${newCycleCount}`);
        // Có thể thêm âm thanh thông báo ở đây
    }, [currentPhase, workCycleCount, getPhaseDuration]);

    // --- useEffect cho Logic Đếm ngược ---
    useEffect(() => {
        // Dừng interval nếu không chạy hoặc hết giờ
        if (!isRunning) {
            return;
        }
        
        // Xử lý khi hết giờ
        if (secondsRemaining <= 0) {
            setIsRunning(false); 
            
            moveToNextPhase();
            return; 
        }

        // Thiết lập interval
        const timerId = setInterval(() => {
            setSecondsRemaining(prevSeconds => prevSeconds - 1);
        }, 1000);

        // Cleanup: Xóa interval khi component unmount hoặc effect re-run
        return () => {
            clearInterval(timerId);
        };
        
    // Chạy lại khi secondsRemaining, isRunning, hoặc moveToNextPhase thay đổi
    }, [secondsRemaining, isRunning, moveToNextPhase]); 

    // --- Hàm xử lý Tạm dừng/Tiếp tục ---
    const handleToggle = () => {
        setIsRunning(prev => !prev);
    }
    
    // --- Hàm xử lý Reset Phase hiện tại ---
    const handleReset = () => {
        setSecondsRemaining(getPhaseDuration(currentPhase));
        setIsRunning(false); // Đặt về trạng thái tạm dừng sau reset
    }

    // --- Hàm chuyển phase thủ công ---
    const handleChangePhase = (phase) => {
        setCurrentPhase(phase);
        setSecondsRemaining(getPhaseDuration(phase));
        setIsRunning(false); // Đặt về trạng thái tạm dừng khi chuyển phase thủ công
        // Reset cycle count khi chuyển thủ công để tránh lỗi logic tự động chuyển
        if (workCycleCount > 0 && phase === PHASES.WORK) {
            setWorkCycleCount(0);
        }
    }
    
    // --- Logic tính toán Phút và Giây để hiển thị ---
    const minutes = Math.floor(secondsRemaining / 60);
    const seconds = secondsRemaining % 60;

    const formatTime = (value) => {
        return value < 10 ? `0${value}` : String(value);
    };

    const displayTime = `${formatTime(minutes)}:${formatTime(seconds)}`;
    
    // --- Hiển thị tên giai đoạn ---
    const getPhaseName = (phase) => {
        switch (phase) {
            case PHASES.WORK:
                return 'LÀM VIỆC';
            case PHASES.SHORT_BREAK:
                return 'NGHỈ NGẮN';
            case PHASES.LONG_BREAK:
                return 'NGHỈ DÀI';
            default:
                return '';
        }
    }
    
    // --- Cấu hình màu sắc dựa trên giai đoạn ---
    const phaseColors = useMemo(() => {
        switch (currentPhase) {
            case PHASES.WORK:
                return { primary: 'bg-red-600/30', text: 'text-red-600', hover: 'bg-red-700', bg: 'bg-red-100' };
            case PHASES.SHORT_BREAK:
                return { primary: 'bg-green-600/30', text: 'text-green-600', hover: 'bg-green-700', bg: 'bg-green-100' };
            case PHASES.LONG_BREAK:
                return { primary: 'bg-blue-600/30', text: 'text-blue-600', hover: 'bg-blue-700', bg: 'bg-blue-100' };
            default:
                return { primary: 'bg-gray-600/30', text: 'text-gray-600', hover: 'bg-gray-700', bg: 'bg-gray-100' };
        }
    }, [currentPhase]);
    

    return (
        <div className={`p-8 rounded-xl shadow-2xl max-w-lg mx-auto backdrop-blur-3xl ${phaseColors.bg}`}>
            <h2 className={`text-3xl font-bold mb-4 text-center ${phaseColors.text}`}>
                {getPhaseName(currentPhase)}
            </h2>
            
            {/* Chuyển đổi Phase thủ công */}
            <div className="flex justify-center space-x-2 mb-6 gap-6 font-mono">
                <PhaseButton 
                    phase={PHASES.WORK} 
                    currentPhase={currentPhase} 
                    onClick={handleChangePhase} 
                    color={phaseColors.primary}
                />
                <PhaseButton 
                    phase={PHASES.SHORT_BREAK} 
                    currentPhase={currentPhase} 
                    onClick={handleChangePhase} 
                    color={phaseColors.primary}
                />
                <PhaseButton 
                    phase={PHASES.LONG_BREAK} 
                    currentPhase={currentPhase} 
                    onClick={handleChangePhase} 
                    color={phaseColors.primary}
                />
            </div>
            
            {/* Hiển thị thời gian */}
            <div className="text-9xl font-extrabold text-center font-mono mb-6" style={{ color: phaseColors.text }}>
                {displayTime}
            </div>

            {/* Thông tin chu kỳ */}
            <div className="text-lg font-semibold text-center mb-6">
                Chu kỳ đã hoàn thành: **{workCycleCount}**
            </div>
            
            {/* Các nút điều khiển */}
            <div className="flex justify-center space-x-4">
                <button 
                    onClick={handleToggle}
                    className={`px-6 py-3 rounded-full text-white font-bold transition-colors ${isRunning ? 'bg-yellow-600 hover:bg-yellow-700' : phaseColors.primary} ${isRunning ? 'ring-4 ring-yellow-300' : `ring-4 ${phaseColors.primary.replace('bg-', 'ring-').replace('-600', '-300')}`}`}
                >
                    {isRunning ? 'Tạm Dừng' : (secondsRemaining === getPhaseDuration(currentPhase) ? 'Bắt Đầu' : 'Tiếp Tục')}
                </button>
                <button 
                    onClick={handleReset}
                    className="px-6 py-3 rounded-full bg-gray-500 hover:bg-gray-600 text-white font-bold transition-colors"
                >
                    Reset
                </button>
            </div>
        </div>
    );
};

// --- Component phụ cho các nút chuyển Phase ---
const PhaseButton = ({ phase, currentPhase, onClick, color }) => {
    const getLabel = (phase) => {
        switch (phase) {
            case 'WORK': return 'Làm Việc';
            case 'SHORT_BREAK': return 'Nghỉ Ngắn';
            case 'LONG_BREAK': return 'Nghỉ Dài';
            default: return '';
        }
    }
    
    // Nút đang hoạt động
    const activeClass = `text-white ${color} ring-2 ring-offset-2 ring-white shadow-md`;
    // Nút không hoạt động
    const inactiveClass = `text-gray-700 bg-gray-200 hover:bg-gray-300`;

    return (
        <button
            onClick={() => onClick(phase)}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-all ${currentPhase === phase ? activeClass : inactiveClass}`}
        >
            {getLabel(phase)}
        </button>
    );
}

export default PomodoroTimer;

// Ví dụ cách sử dụng (trong App.js):
/*
import PomodoroTimer from './PomodoroTimer';

function App() {
  return (
    <div className="p-10 min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-10">Bộ Đếm Pomodoro</h1>
      <PomodoroTimer />
      <div className="mt-8 text-center text-gray-500">
        <p>Chu kỳ: 25 phút Làm việc, 5 phút Nghỉ Ngắn.</p>
        <p>Sau 4 chu kỳ Làm việc: 15 phút Nghỉ Dài.</p>
      </div>
    </div>
  );
}
*/