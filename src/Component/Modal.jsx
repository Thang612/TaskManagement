import { useEffect, useRef } from "react";

const Modal = ({ children, handleClose }) => {
  
  const modalRef = useRef(null);

  // 1️⃣ Bấm ESC để đóng
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [handleClose]);

  // 2️⃣ Click ra nền để đóng
  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      handleClose();
    }
  };

  return (
    <div
      className="fixed top-0 left-0 w-full h-full bg-gray-700/30 z-50 flex justify-center items-center"
      onClick={handleClickOutside}
    >
      {/* Nút close góc phải */}
      <div
        className="absolute top-4 right-4 cursor-pointer p-2"
        onClick={handleClose}
      >
        <i className="fa-solid fa-xmark"></i>
      </div>

      {/* Nội dung modal */}
      <div ref={modalRef}>
        {children}
      </div>
    </div>
  );
};

export default Modal;
