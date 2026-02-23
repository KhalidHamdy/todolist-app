"use client";

import { useState } from "react";
import { toast } from "sonner";

interface Task {
  name: string;
  completed: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editIndex, setEditIndex] = useState<number>(-1);
  const [searchQuery, setSearchQuery] = useState("");

  const HandleAddTask = () => {
    const input = document.getElementById("taskInput") as HTMLInputElement;
    const task = input.value.trim().toLowerCase();
    if (
      task &&
      task !== "" &&
      !tasks.some((task_) => task_.name.toLowerCase() === task)
    ) {
      setTasks([...tasks, { name: task, completed: false }]);
      input.value = "";
    } else {
      toast("Task already exists or input is empty");
      input.value = "";
    }
  };

  const handleCompleteTask = (index: number) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  const CompleteAllTasks = () => {
    const allFinished = tasks.every((task) => task.completed === true);
    if (allFinished) {
      toast.success("Congratulations!! You have completed all Tasks!!");
    }
  };
  const handleEditTask = (index: number) => {
    setEditIndex(index);
  };

  const handleSave = () => {
    const newTask = (
      document.getElementById("task_edit") as HTMLInputElement
    ).value.trim();
    if (newTask === "") {
      toast("Task cannot be empty");
      return;
    }
    const duplicate = tasks.some((task, index) => {
      return (
        index !== editIndex && task.name.toLowerCase() === newTask.toLowerCase()
      );
    });

    if (duplicate) {
      toast("Task already exists");
      return;
    }

    const updatedTasks = tasks.map((task, index) => {
      return index === editIndex ? { ...task, name: newTask } : task;
    });

    setTasks(updatedTasks);
    setEditIndex(-1);
  };
  const handleDeleteTask = (index: number) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const displayedTasks = tasks.filter((task) =>
    task.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="m-auto border-2 rounded-lg border-gray-700 w-1/2 h-max flex justify-start flex-col">
      <div className="border-b-2 border-gray-700 pb-4">
        <h1 className="text-xl font-bold text-center mt-5">Todo List</h1>
        <input
          type="search"
          placeholder="Search tasks..."
          className="w-[90%] block ml-4 mt-4 p-2 border border-gray-300 rounded-md"
          onChange={handleSearch}
        />
      </div>
      <div className="flex flex-col gap-4 mt-4 p-4">
        {displayedTasks.map((task, index) => {
          return (
            <div
              key={index}
              className="w-full flex justify-between gap-1 items-center"
            >
              {editIndex === index ? (
                <>
                  <input
                    id="task_edit"
                    defaultValue={task.name}
                    className={
                      "w-9/12 text-lg border-2 border-gray-300 rounded-md p-0.5 cursor-pointer"
                    }
                  />
                  <button
                    className="bg-green-500 text-blue-500 rounded-md w-2/12 p-0.5 cursor-pointer"
                    onClick={() => {
                      handleSave();
                    }}
                  >
                    Save
                  </button>
                </>
              ) : (
                <span
                  className={`w-11/12 text-lg cursor-pointer ${task.completed ? "line-through" : ""}`}
                  onClick={() => {
                    handleCompleteTask(index);
                    CompleteAllTasks();
                  }}
                >
                  {task.name}
                </span>
              )}
              <button
                className={`text-blue-500 p-1  cursor-pointer ${editIndex === index ? "hidden" : "visible"}`}
                onClick={() => handleEditTask(index)}
              >
                edit
              </button>
              <button
                className={`text-red-500 p-1 cursor-pointer ${editIndex === index ? "hidden" : "visible"}`}
                onClick={() => handleDeleteTask(index)}
              >
                X
              </button>
            </div>
          );
        })}
      </div>
      <div className="border-t-2 border-gray-700 flex justify-start items-start gap-2 pt-4">
        <input
          id="taskInput"
          type="text"
          placeholder="Add a new task..."
          className="w-[85%] block ml-4 h-10 mb-4 p-2 border border-gray-300 rounded-md"
        />
        <button
          onClick={HandleAddTask}
          className="w-[9%] bg-green-500 text-white text-center text-m block h-10 rounded-md cursor-pointer"
        >
          Add
        </button>
      </div>
    </div>
  );
}
