/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "@/src/pages/landing";
import DashboardPage from "@/src/pages/dashboard";
import MyPlantsPage from "@/src/pages/my-plants";
import PlantDetailsPage from "@/src/pages/plant-details";
import AddPlantPage from "@/src/pages/add-plant";
import DiagnosePage from "@/src/pages/diagnose";
import LibraryPage from "@/src/pages/library";
import CareRemindersPage from "@/src/pages/care-reminders";
import { DashboardLayout } from "@/src/components/layout/dashboard-layout";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/plants" element={<MyPlantsPage />} />
          <Route path="/plants/:id" element={<PlantDetailsPage />} />
          <Route path="/add-plant" element={<AddPlantPage />} />
          <Route path="/diagnose" element={<DiagnosePage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/reminders" element={<CareRemindersPage />} />
          <Route path="/settings" element={<div className="p-8 text-center text-slate-500">Settings Page (Coming Soon)</div>} />
        </Route>
      </Routes>
    </Router>
  );
}
