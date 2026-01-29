<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Project;
use App\Models\Task;
use Inertia\Inertia;

class TaskController extends Controller
{
     public function index(Request $request) 
     {
        $projects = Project::all();
        $projectId = $request->project_id;

        $tasks = $projectId
            ? Task::where('project_id', $projectId)->orderBy('priority')->get()
            : [];
        return Inertia::render('Tasks/Index', [
            'projects' => $projects,
            'tasks' => $tasks,
            'projectId' => $projectId,
        ]);
     }

     public function store(Request $request)
     {
        $request->validate([
            'name' => 'required|string|max:255',
            'project_id' => 'required|exists:projects,id',
        ]);

        $maxPriority = Task::where('project_id', $request->project_id)->max('priority') ?? 0;

        Task::create([
            'name' => $request->name,
            'project_id' => $request->project_id,
            'priority' => $maxPriority + 1,
        ]);

         return redirect()->route('tasks.index', ['project_id' => $request->project_id]);


     }


    public function update(Request $request, Task $task)
    {
        $request->validate(['name' => 'required']);

        $task->update(['name' => $request->name]);

        return redirect()->back();
    }


    public function destroy(Task $task)
    {
        $task->delete();

        return redirect()->back();
    }


    public function reorder(Request $request)
    {
        foreach ($request->order as $index => $id) {
            $task = Task::find($id);

            if ($task) {
                $task->priority = $index + 1;
                $task->save();
            }
        }

        return redirect()->back();
    }




}
