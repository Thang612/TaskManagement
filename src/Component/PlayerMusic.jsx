import { useState } from "react";

// 1. Cập nhật hàm getEmbedSrc để thêm &mute=1
const getEmbedSrc = (url) => {
    // This regex extracts the 11-character video ID from common YouTube URLs
    const videoIdMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/)|youtube-nocookie\.com\/embed\/)([a-zA-Z0-9_-]{11})/);
    const videoId = videoIdMatch ? videoIdMatch[1] : '';

    // Trả về URL nhúng với autoplay=1 và **mute=1**
    return videoId
        ? `https://www.youtube.com/embed/${videoId}?autoplay=1`
        : '';
};

const PlayerMusic = () => {
    // Giá trị khởi tạo nên là false để không tự động phát ngay khi trang tải
    const [isPlaying, setIsPlaying] = useState(false); 
    const embedSrc = getEmbedSrc("https://youtu.be/ihZYtrWTbkY?si=fAM4H2WGobvG_7t9")

    
    return (<>
        <div className="flex justify-between ">
            <div className="flex gap-4 text-2xl z-40">
                {/* 3. Nút Play/Pause gọi hàm togglePlay */}
                <i 
                    onClick={()=> setIsPlaying(isPlaying ? false : true)} 
                    className={`cursor-pointer px-2 fa-solid ${isPlaying ? "fa-volume-high" :"fa-volume-xmark" }`}
                ></i>
                
            </div>

            {/* 4. CHỈ RENDER <iframe> KHI isPlaying LÀ TRUE */}
            {isPlaying && (
                <iframe
                    // Bạn có thể chỉnh sửa kích thước để ẩn nó đi, ví dụ: className="w-0 h-0 absolute"
                    className="w-full h-full rounded-lg shadow-lg absolute opacity-0    "
                    src={embedSrc}
                    title="Trailer"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                ></iframe>
            )}
        </div>
    </>)
}

export default PlayerMusic;