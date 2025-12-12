import { useState, useEffect, useRef } from "react"; // 1. Import useEffect và useRef
import { getDataCookie } from "../service";
import Cookies from "js-cookie";
import UpdateTask from "./UpdateTask";

export const STATUS_OPTIONS = [
    { value: "TODO", label: "Cần làm", color: "bg-red-400" },
    { value: "IN_PROGRESS", label: "Đang tiến hành", color: "bg-blue-400" },
    { value: "REVIEW", label: "Chờ duyệt", color: "bg-yellow-400" },
    { value: "DONE", label: "Hoàn thành", color: "bg-green-400" },
    { value: "BLOCKED", label: "Bị chặn", color: "bg-gray-400" },
];

const Task = ({ task, deleteTask, reload }) => {
    const actionRef = useRef(null);
    const [isDelete, setIsDelete] = useState(false);

    const [isShowAction, setIsShowAction] = useState(false);
    const [bgColor, setBgColor] = useState();
    const [isUpdateTask, setIsUpdateTask] = useState(false);
    

    useEffect(() => {
        setBgColor(STATUS_OPTIONS.find((s) => s.value === task.status)?.color || task.color)
        function handleClickOutside(event) {
            if (actionRef.current && !actionRef.current.contains(event.target)) {
                setIsShowAction(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [actionRef, task]);

    const handleClose = () =>{
        setIsUpdateTask(false);
    }

    const handleChange = (e, task) => {
        let data = getDataCookie();

        const selected = STATUS_OPTIONS.find(
            (item) => item.value === e.target.value
        );
        if (selected) {
            const index = data.findIndex(t => t.name === task.name);

            if (index !== -1) {
                console.log(data, index)
                data[index].status = selected.value;
            }

            Cookies.set("Tasks", JSON.stringify(data), { expires: 7 });

            setBgColor(selected.color);
        }
    };

    const handleDelete = () => {
        if (window.confirm("Bạn có chắc chắn xóa không, hành động này không thể khôi phục!!!")) {
            setIsDelete(true);
            const timer = setTimeout(() => {

                setIsDelete(false);
            }, 400)
            deleteTask(task);
            return () => clearTimeout(timer);
        }
    }

    return (
        <>
            <div className={`task max-w-full flex gap-6 items-center justify-between duration-700 ${isDelete ? "opacity-0" : "opacity-100"}`} >
                <div className={`h-full w-1 rounded-full ${bgColor} `}>&nbsp;</div>
                <div className="w-2/4"><h2 className='font-serif'>{task.name}</h2></div>
                <div><select
                    name="selectStatus"
                    id="selectStatus"
                    onChange={(e) => handleChange(e, task)}
                    className={`text-sm font-mono px-1 py-2 focus:outline-none rounded-full text-white transition-all duration-200 ${bgColor}`}
                >
                    {STATUS_OPTIONS.map((status) => (
                        // Lưu ý: nên dùng defaultValue thay vì selected trong form control của React
                        <option className="px-2 rounded-sm" key={status.value} value={status.value} selected={status.value === task.status}>
                            {status.label}
                        </option>
                    ))}
                </select></div>

                {/* 4. Gắn Ref vào container hành động */}
                <div className="relative px-5" ref={actionRef}>
                    {/* Toggle trạng thái isShowAction */}
                    <i
                        className="z-10 fa-solid fa-ellipsis-vertical cursor-pointer"

                        onClick={() => setIsShowAction(prev => !prev)}
                    ></i>
                    {isShowAction &&
                        <div className="
                        absolute right-0 bottom-0 
                        w-32 bg-white rounded-md shadow-lg 
                        transition duration-300 ease-out 
                        opacity-100 translate-y-full 
                        z-50
                    ">
                            <div onClick={()=>setIsUpdateTask(true)} className="py-2 px-4 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-t-md cursor-pointer border-b">
                                <i className="fa-regular fa-pen-to-square mr-3"></i> Sửa
                            </div>
                            <div onClick={handleDelete} className="py-2 px-4 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-b-md cursor-pointer">
                                <i className="fa-solid fa-trash mr-3"></i> Xóa
                            </div>
                        </div>
                    }
                </div>
            </div>
            {isUpdateTask && <UpdateTask task={task} reload={reload} handleCLose={handleClose}/>}
        </>
    )
}

export default Task;