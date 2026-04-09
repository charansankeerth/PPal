import React from "react";
import { Task } from "@/src/lib/mockData";
import { Card, CardContent, CardFooter, CardHeader } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { TaskBadge } from "./task-badge";
import { Calendar, CheckCircle, MoreHorizontal } from "lucide-react";
import { format, parseISO, isValid } from "date-fns";

interface TaskCardProps {
  task: Task;
  onComplete: (id: string) => void;
  onEdit: (id: string) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onComplete, onEdit }) => {
  const formatDate = (dateString: string) => {
    const date = parseISO(dateString);
    return isValid(date) ? format(date, "MMM d") : dateString;
  };

  return (
    <Card className="overflow-hidden hover:shadow-md transition-all duration-300">
      <div className="relative h-32 overflow-hidden">
        <img 
          src={task.plantImage} 
          alt={task.plantName} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <TaskBadge status={task.status} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <h3 className="text-white font-semibold truncate">{task.plantName}</h3>
        </div>
      </div>
      
      <CardContent className="pt-4 pb-2">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="font-medium text-slate-900">{task.type}</p>
            <p className="text-xs text-slate-500">Every {task.frequency} days</p>
          </div>
          <div className="flex items-center text-xs font-medium text-slate-600 bg-slate-50 px-2 py-1 rounded-md">
            <Calendar size={12} className="mr-1.5" />
            {formatDate(task.dueDate)}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-2 flex gap-2">
        <Button 
          className="flex-1 h-9 text-xs" 
          variant={task.status === 'Completed' ? "secondary" : "default"}
          onClick={() => onComplete(task.id)}
          disabled={task.status === 'Completed'}
        >
          <CheckCircle size={14} className="mr-1.5" />
          {task.status === 'Completed' ? 'Done' : 'Mark Done'}
        </Button>
        <Button 
          variant="outline" 
          size="icon" 
          className="h-9 w-9"
          onClick={() => onEdit(task.id)}
        >
          <MoreHorizontal size={16} />
        </Button>
      </CardFooter>
    </Card>
  );
}
