import React, { useState, useEffect } from "react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { X, Calendar as CalendarIcon } from "lucide-react";
import { addDays, format } from "date-fns";

interface AddReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export function AddReminderModal({ isOpen, onClose, onSubmit }: AddReminderModalProps) {
  const [formData, setFormData] = useState({
    plantName: "",
    taskType: "Water",
    frequency: "7",
    nextDueDate: format(new Date(), "yyyy-MM-dd"),
    notes: ""
  });

  const [previewDates, setPreviewDates] = useState<string[]>([]);

  useEffect(() => {
    if (formData.nextDueDate && formData.frequency) {
      const start = new Date(formData.nextDueDate);
      const freq = parseInt(formData.frequency);
      const dates = [
        start,
        addDays(start, freq),
        addDays(start, freq * 2)
      ];
      setPreviewDates(dates.map(d => format(d, "MMM d")));
    }
  }, [formData.nextDueDate, formData.frequency]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h2 className="text-xl font-semibold text-slate-900">Add Care Reminder</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 rounded-full">
            <X size={18} />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Plant Name</label>
            <Input 
              placeholder="e.g. Monstera" 
              value={formData.plantName}
              onChange={e => setFormData({...formData, plantName: e.target.value})}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Task Type</label>
              <select 
                className="flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
                value={formData.taskType}
                onChange={e => setFormData({...formData, taskType: e.target.value})}
              >
                <option value="Water">Watering</option>
                <option value="Fertilize">Fertilizing</option>
                <option value="Prune">Pruning</option>
                <option value="Repot">Repotting</option>
                <option value="Pest Check">Pest Check</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Frequency (Days)</label>
              <Input 
                type="number" 
                min="1"
                value={formData.frequency}
                onChange={e => setFormData({...formData, frequency: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Next Due Date</label>
            <Input 
              type="date" 
              value={formData.nextDueDate}
              onChange={e => setFormData({...formData, nextDueDate: e.target.value})}
              required
            />
          </div>

          {previewDates.length > 0 && (
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
              <p className="text-xs font-medium text-slate-500 mb-2 flex items-center">
                <CalendarIcon size={12} className="mr-1.5" /> Smart Schedule Preview
              </p>
              <div className="flex gap-2">
                {previewDates.map((date, i) => (
                  <span key={i} className="text-xs bg-white border border-slate-200 px-2 py-1 rounded-md text-slate-700 shadow-sm">
                    {date}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Notes (Optional)</label>
            <Input 
              placeholder="e.g. Use liquid fertilizer" 
              value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Create Reminder</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
