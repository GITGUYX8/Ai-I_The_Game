"use client";

import { Toaster } from "@puzzle-lab/components/ui/toaster";
import { Toaster as Sonner } from "@puzzle-lab/components/ui/sonner";
import { TooltipProvider } from "@puzzle-lab/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "@puzzle-lab/pages/Index";
import Learn from "@puzzle-lab/pages/Learn";
import ArenaPage from "@puzzle-lab/pages/ArenaPage";
import MultiplayerPage from "@puzzle-lab/pages/MultiplayerPage";
import LeaderboardPage from "@puzzle-lab/pages/LeaderboardPage";
import NotFound from "@puzzle-lab/pages/NotFound";

const queryClient = new QueryClient();

export default function PuzzleLabGame() {
    return (
        <QueryClientProvider client={queryClient}>
            <TooltipProvider>
                <Toaster />
                <Sonner />
                <BrowserRouter basename="/puzzle-lab">
                    <Routes>
                        <Route path="/" element={<Index />} />
                        <Route path="/learn" element={<Learn />} />
                        <Route path="/arena" element={<ArenaPage />} />
                        <Route path="/multiplayer" element={<MultiplayerPage />} />
                        <Route path="/leaderboard" element={<LeaderboardPage />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </BrowserRouter>
            </TooltipProvider>
        </QueryClientProvider>
    );
}
