"use client";

import { AppHeader } from "@/components/layout/app-header";
import { InteractionsSection } from "@/components/interactions/interactions-section";
import { MoviesSection } from "@/components/movies/movies-section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <div className="min-h-full bg-muted/30">
      <AppHeader />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Tabs defaultValue="movies">
          <TabsList className="mb-4">
            <TabsTrigger value="movies">Películas</TabsTrigger>
            <TabsTrigger value="interactions">Interacciones</TabsTrigger>
          </TabsList>
          <TabsContent value="movies">
            <MoviesSection />
          </TabsContent>
          <TabsContent value="interactions">
            <InteractionsSection />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
