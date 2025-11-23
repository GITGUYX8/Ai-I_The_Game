"use client";

import { Toaster } from "@spot-ai/components/ui/toaster";
import { Toaster as Sonner } from "@spot-ai/components/ui/sonner";
import { TooltipProvider } from "@spot-ai/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Index from "@spot-ai/pages/Index";

const queryClient = new QueryClient();

export default function SpotAIGame() {
    return (
        <QueryClientProvider client={queryClient}>
            <TooltipProvider>
                <Toaster />
                <Sonner />
                <Index />
            </TooltipProvider>
        </QueryClientProvider>
    );
}
