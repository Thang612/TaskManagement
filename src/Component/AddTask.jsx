import { useEffect, useState } from "react";
import { STATUS_OPTIONS } from "./Task";
import Cookies from "js-cookie";
import { getDataCookie } from "../service";
import { toast } from "react-toastify";


const AddTask = ({ reload }) => {
    const [addTask, setAddTask] = useState('');

    useEffect(() => {
        const handler = (e) => {
            if (e.key === "Enter" && addTask.trim() !== "") {
                handleAddTask();
            }
        };

        document.addEventListener("keypress", handler);

        return () => {
            document.removeEventListener("keypress", handler);
        };
    }, [addTask]);

    const handleAddTask = () => {
        if (!addTask || addTask.trim() === "") {
            toast.error("Tên công việc không được để trống!");
            return; // Dừng hàm
        }
        let data = getDataCookie()
        data = [{ name: addTask, status: STATUS_OPTIONS[0].value }, ...data]
        Cookies.set("Tasks", JSON.stringify(data), { expires: 7 })
        toast.success("Thêm task thành công !!!")
        reload()
    }

    return (<>
        <div className="animate__animated animate__fadeInUp">
            <h2 className="text-center text-2xl">Thêm công việc cần làm </h2>
            <div>
                <input autoFocus onChange={(e) => setAddTask(e.target.value)} type="text" placeholder="Tên công việc" className="px-4 py-2 mt-3 focus:outline-none" />

                <button className={`${addTask === '' ? 'bg-gray-500' : 'bg-gray-800'} px-4 py-2 text-white `} disabled={addTask === '' ? true : false} onClick={handleAddTask}>Add</button>
            </div>

        </div>

    </>)
}

export default AddTask;