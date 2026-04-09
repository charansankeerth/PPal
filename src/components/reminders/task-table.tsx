import React from "react";
import { Task } from "@/src/lib/mockData";
import { Button } from "@/src/components/ui/button";
import { TaskBadge } from "./task-badge";
import { CheckCircle, Clock, Edit2 } from "lucide-react";
import { format, parseISO, isValid } from "date-fns";

interface TaskTableProps {
  tasks: Task[];
  onComplete: (id: string) => void;
  onSnooze: (id: string) => void;
  onEdit: (id: string) => void;
}

export function TaskTable({ tasks, onComplete, onSnooze, onEdit }: TaskTableProps) {
  const formatDate = (dateString: string) => {
    const date = parseISO(dateString);
    return isValid(date) ? format(date, "MMM d, yyyy") : dateString;
  };

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-100 shadow-sm bg-white">
      <table className="w-full text-sm text-left">
        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
          <tr>
            <th className="px-6 py-4 font-medium">Plant Name</th>
            <th className="px-6 py-4 font-medium">Task Type</th>
            <th className="px-6 py-4 font-medium">Due Date</th>
            <th className="px-6 py-4 font-medium">Priority</th>
            <th className="px-6 py-4 font-medium">Status</th>
            <th className="px-6 py-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {tasks.map((task) => (
            <tr key={task.id} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-3">
                <img 
                  src={task.plantImage} 
                  alt={task.plantName} 
                  className="w-8 h-8 rounded-full object-cover"
                />
                {task.plantName}
              </td>
              <td className="px-6 py-4 text-slate-600">{task.type}</td>
              <td className="px-6 py-4 text-slate-600">{formatDate(task.dueDate)}</td>
              <td className="px-6 py-4">
                <span className={`
                  inline-flex items-center px-2 py-1 rounded-md text-xs font-medium
                  ${task.priority === 'High' ? 'bg-red-50 text-red-700' : 
                    task.priority === 'Medium' ? 'bg-orange-50 text-orange-700' : 
                    'bg-blue-50 text-blue-700'}
                `}>
                  {task.priority}
                </span>
              </td>
              <td className="px-6 py-4">
                <TaskBadge status={task.status} />
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50"
                    onClick={() => onComplete(task.id)}
                    title="Mark Done"
                  >
                    <CheckCircle size={16} />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                    onClick={() => onSnooze(task.id)}
                    title="Snooze"
                  >
                    <Clock size={16} />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-slate-400 hover:text-slate-600"
                    onClick={() => onEdit(task.id)}
                    title="Edit"
                  >
                    <Edit2 size={16} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
