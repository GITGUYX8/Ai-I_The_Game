"use client";

import { Toaster } from "@prompt-battle/components/ui/toaster";
import { Toaster as Sonner } from "@prompt-battle/components/ui/sonner";
import { TooltipProvider } from "@prompt-battle/components/ui/tooltip";
import { ConnectionStatus } from "@prompt-battle/components/ConnectionStatus";
import { ErrorBoundary } from "@prompt-battle/components/ErrorBoundary";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// Lazy load pages
const Index = lazy(() => import("@prompt-battle/pages/Index"));
const Learn = lazy(() => import("@prompt-battle/pages/Learn"));
const ArenaPage = lazy(() => import("@prompt-battle/pages/ArenaPage"));
const LeaderboardPage = lazy(() => import("@prompt-battle/pages/LeaderboardPage"));
const NotFound = lazy(() => import("@prompt-battle/pages/NotFound"));
const ScribbleHome = lazy(() => import("@prompt-battle/components/scribble/ScribbleHome").then(m => ({ default: m.ScribbleHome })));
const ScribbleRoom = lazy(() => import("@prompt-battle/components/scribble/ScribbleRoom").then(m => ({ default: m.ScribbleRoom })));

const PageLoader = () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-violet-900 to-indigo-900">
        <div className="text-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
    </div>
);

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 5 * 60 * 1000,
            gcTime: 10 * 60 * 1000,
            refetchOnWindowFocus: false,
            retry: 1,
        },
    },
});

export default function PromptBattleGame() {
    return (
        <ErrorBoundary>
            <QueryClientProvider client={queryClient}>
                <TooltipProvider>
                    <ConnectionStatus />
                    <Toaster />
                    <Sonner />
                    <BrowserRouter basename="/prompt-battle">
                        <Suspense fallback={<PageLoader />}>
                            <Routes>
                                <Route path="/" element={<Index />} />
                                <Route path="/learn" element={<Learn />} />
                                <Route path="/arena" element={<ArenaPage />} />
                                <Route path="/battle" element={<ScribbleHome />} />
                                <Route path="/battle/room/:roomCode" element={<ScribbleRoom />} />
                                <Route path="/leaderboard" element={<LeaderboardPage />} />
                                <Route path="*" element={<NotFound />} />
                            </Routes>
                        </Suspense>
                    </BrowserRouter>
                </TooltipProvider>
            </QueryClientProvider>
        </ErrorBoundary>
    );
}
