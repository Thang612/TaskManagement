import { useEffect, useState } from "react";
import Task from "./Task";
import Modal from "./Modal";
import AddTask from "./AddTask";
import { Cookies, getDataCookie } from "../service";
import { toast } from "react-toastify";


const TaskLists = () => {
    const [isShowModalAddTask, setIsShowModalAddTask] = useState(false);
    const [tasks, setTasks] = useState([]);

    // Hàm reload cookie
    const reloadTasks = () => {
        let data = getDataCookie();
        setIsShowModalAddTask(false);
        setTasks(data);
    };

    // Load 1 lần ban đầu
    useEffect(() => {
        reloadTasks();
    }, []);

    const handleCloseModalAddTask = () => {
        setIsShowModalAddTask(false);
    };

    const handleDeleteTask = (task) => {
        let data = getDataCookie();

        data = data.filter(t => t.name !== task.name);
        Cookies.set("Tasks", JSON.stringify(data), { expires: 7 })
        toast.success("Xóa task thành công!!!");
        reloadTasks();

    }

    return (
        <>
            <div className="flex justify-end mb-3">
                <div
                    className="inline-block px-4 py-2 cursor-pointer border-2 border-black rounded-md"
                    onClick={() => setIsShowModalAddTask(true)}
                >
                    Thêm công việc <i className="fa-solid fa-circle-plus"></i>
                </div>
            </div>

            <div className="h-3/4 overflow-y-auto overflow-x-hidden flex flex-col gap-5">
                {tasks.length > 0 && tasks.map((task, index) => {
                    return <Task key={`task-${index}`} task={task} reload={reloadTasks} deleteTask={handleDeleteTask} />
                })}
            </div>

            {isShowModalAddTask && (
                <Modal
                    handleClose={handleCloseModalAddTask}
                    children={<AddTask reload={reloadTasks} />}
                />
            )}
        </>
    );
};

export default TaskLists;
