import React, { useEffect, useState } from "react";
import { usePage, router } from "@inertiajs/react";

export default function Index() {
    const { projects, tasks, projectId } = usePage().props;

    const [selectedProject, setSelectedProject] = useState(projectId || "");
    const [newProjectName, setNewProjectName] = useState("");
    const [newTaskName, setNewTaskName] = useState("");
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [editingTaskName, setEditingTaskName] = useState("");
    const [localTasks, setLocalTasks] = useState(tasks || []);

    useEffect(() => {
        setLocalTasks(tasks || []);
    }, [tasks]);

    const handleProjectChange = (e) => {
        const id = e.target.value;
        setSelectedProject(id);
        router.get("/tasks", { project_id: id }, { preserveState: true });
    };

    const handleAddProject = (e) => {
        e.preventDefault();

        router.post("/projects", { name: newProjectName }, {
            onSuccess: () => setNewProjectName("")
        });
    };

    const handleAddTask = (e) => {
        e.preventDefault();

        router.post("/tasks", {
            name: newTaskName,
            project_id: selectedProject,
        }, {
            onSuccess: () => setNewTaskName("")
        });
    };

    const handleDeleteTask = (taskId) => {
        if (!confirm("Delete this task?")) return;
        router.delete(`/tasks/${taskId}`);
    };

    const startEditTask = (task) => {
        setEditingTaskId(task.id);
        setEditingTaskName(task.name);
    };

    const saveEditTask = (taskId) => {
        router.put(`/tasks/${taskId}`, {
            name: editingTaskName,
        }, {
            onSuccess: () => setEditingTaskId(null)
        });
    };

    
    const handleDragStart = (e, index) => {
        e.dataTransfer.setData("taskIndex", index);
        e.dataTransfer.effectAllowed = "move";
    };


  const handleDrop = (e, index) => {
    e.preventDefault();

    const draggedIndex = Number(e.dataTransfer.getData("taskIndex"));
    if (draggedIndex === index) return;

    const updated = [...localTasks];
    const [movedItem] = updated.splice(draggedIndex, 1);
    updated.splice(index, 0, movedItem);

    
    setLocalTasks(updated);

    
    router.post("/tasks/reorder", {
        order: updated.map(t => t.id),
    }, {
        preserveScroll: true,
        preserveState: true,
    });
};



    return (
        <div className="w-5/12 mx-auto mt-12">
            <h1 className="text-2xl font-bold mb-6">Task Manager</h1>

            
            <div className="flex items-center justify-between gap-6">
                <select
                    value={selectedProject}
                    onChange={handleProjectChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white"
                >
                    <option value="">Select a project</option>
                    {projects.map((project) => (
                        <option key={project.id} value={project.id}>
                            {project.name}
                        </option>
                    ))}
                </select>

                <form
                    onSubmit={handleAddProject}
                    className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm"
                >
                    <input
                        type="text"
                        placeholder="New project name"
                        value={newProjectName}
                        onChange={(e) => setNewProjectName(e.target.value)}
                        required
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm cursor-pointer">
                        Add
                    </button>
                </form>
            </div>


            <h2 className="mt-16 text-xl font-semibold">Tasks</h2>

            {selectedProject ? (
                <>
                <form onSubmit={handleAddTask} className="flex gap-3 mt-4">
                    <input
                        type="text"
                        placeholder="New task name"
                        value={newTaskName}
                        onChange={(e) => setNewTaskName(e.target.value)}
                        required
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                    <button className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm cursor-pointer">
                        Add Task
                    </button>
                </form>

                <ul className="mt-6 space-y-2">
                {localTasks.map((task, index) => (
                    <li
                        key={task.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, index)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => handleDrop(e, index)}
                        className="p-3 border border-gray-300 bg-gray-50 rounded-md flex items-center justify-between"
                    >
                        {editingTaskId === task.id ? (
                            <div className="flex gap-2 w-full">
                                <input
                                    value={editingTaskName}
                                    onChange={(e) => setEditingTaskName(e.target.value)}
                                    className="border border-gray-300 rounded px-2 py-1 flex-1"
                                />
                                <button
                                    onClick={() => saveEditTask(task.id)}
                                    className="bg-blue-500 text-white px-3 py-1 rounded cursor-pointer cursor-pointer"
                                >
                                    Save
                                </button>
                            </div>
                        ) : (
                            <>
                                <span className="flex-1 cursor-grab">☰ {task.name}</span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => startEditTask(task)}
                                        className="bg-yellow-400 text-white px-3 py-1 rounded cursor-pointer"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDeleteTask(task.id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        
                </>
            ) : (
                <p className="mt-4 text-gray-600">Please select a project to view and manage tasks.</p>
            )}

            
        </div>
    );
}
