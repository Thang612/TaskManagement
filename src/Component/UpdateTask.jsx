import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getDataCookie } from "../service";
import { toast } from "react-toastify";


const UpdateTask = ({ task, reload, handleCLose }) => {
    const [updateTask, setUpdateTask] = useState('');

    useEffect(() => {
        setUpdateTask(task.name)
       
    }, [task]);

    const handleUpdateTask = () => {
        if (!updateTask || updateTask.trim() === "") {
            toast.error("Tên công việc không được để trống!");
            return; // Dừng hàm
        }
        let data = getDataCookie()
        let index = data.findIndex(t => t.name === task.name);
        data[index].name = updateTask;

        Cookies.set("Tasks", JSON.stringify(data), { expires: 7 });
        toast.success("Cập nhật task thành công!!!");
        setUpdateTask('')
        handleCLose();
        reload()
    }

    return (<>
        <div className=" top-0 left-0 w-full h-full fixed flex justify-center items-center bg-gray-700/30">
            <div className="animate__animated animate__fadeInUp">
                <h2 className="text-center text-2xl">Thêm công việc cần làm </h2>
                <div>
                    <input
                        onKeyPress={(e) => { // Thay thế useEffect
                            if (e.key === "Enter" && updateTask.trim() !== "") {
                                handleUpdateTask();
                            }
                        }}
                        autoFocus onChange={(e) => setUpdateTask(e.target.value)} value={updateTask} type="text" placeholder="Tên công việc" className="px-4 py-2 mt-3 focus:outline-none" />

                    <button className={`${updateTask === '' ? 'bg-gray-500' : 'bg-gray-800'} px-4 py-2 text-white `} disabled={updateTask === '' ? true : false} onClick={handleUpdateTask}>Update</button>
                </div>
            </div>
        </div>

    </>)
}

export default UpdateTask;