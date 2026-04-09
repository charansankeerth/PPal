import React from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Droplets, Sun, Thermometer, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Plant } from "@/src/lib/mockData";

interface PlantCardProps {
  plant: Plant;
}

export const PlantCard: React.FC<PlantCardProps> = ({ plant }) => {
  const statusVariant = (
    plant.healthStatus === 'Healthy' ? 'success' : 
    plant.healthStatus === 'Needs Attention' ? 'warning' : 
    'critical'
  ) as "success" | "warning" | "critical";

  return (
    <Card className="overflow-hidden hover:shadow-md transition-all duration-300 group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={plant.image} 
          alt={plant.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3">
          <Badge variant={statusVariant} className="shadow-sm backdrop-blur-sm bg-white/90">
            {plant.healthStatus}
          </Badge>
        </div>
      </div>
      
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-lg text-slate-900">{plant.name}</h3>
            <p className="text-sm text-slate-500">{plant.type}</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pb-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-slate-600 bg-slate-50 p-2 rounded-lg">
            <Droplets size={14} className="text-blue-500" />
            <span>{plant.nextWatering}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 bg-slate-50 p-2 rounded-lg">
            <Sun size={14} className="text-orange-500" />
            <span>{plant.light}</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-0">
        <Link to={`/plants/${plant.id}`} className="w-full">
          <Button variant="outline" className="w-full group-hover:bg-[var(--color-primary)] group-hover:text-white group-hover:border-[var(--color-primary)] transition-colors">
            View Details <ArrowRight size={14} className="ml-2" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
