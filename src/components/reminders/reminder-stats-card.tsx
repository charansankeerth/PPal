import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Droplets, Sprout, Scissors } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/src/components/ui/button";

interface ReminderStatsCardProps {
  upcomingCount: number;
  overdueCount: number;
}

export function ReminderStatsCard({ upcomingCount, overdueCount }: ReminderStatsCardProps) {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle>Care Tasks Today</CardTitle>
        <Link to="/reminders">
          <Button variant="link" className="h-auto p-0 text-sm">View All</Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="bg-blue-100 text-blue-600 p-2 rounded-full">
                <Droplets size={16} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900">Water Monstera</p>
                <p className="text-xs text-slate-500">Due Today</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="bg-green-100 text-green-600 p-2 rounded-full">
                <Sprout size={16} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900">Fertilize Aloe</p>
                <p className="text-xs text-slate-500">Due Today</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="bg-orange-100 text-orange-600 p-2 rounded-full">
                <Scissors size={16} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900">Prune Rose</p>
                <p className="text-xs text-slate-500">Overdue (2 days)</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <div className="text-center p-2 bg-slate-50 rounded-lg">
              <p className="text-2xl font-bold text-slate-900">{upcomingCount}</p>
              <p className="text-xs text-slate-500">Upcoming</p>
            </div>
            <div className="text-center p-2 bg-red-50 rounded-lg">
              <p className="text-2xl font-bold text-red-600">{overdueCount}</p>
              <p className="text-xs text-red-500">Overdue</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
