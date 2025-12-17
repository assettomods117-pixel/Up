import { useQuery, useMutation } from "@tanstack/react-query";
import { RouletteWheel } from "@/components/roulette-wheel";
import { CodeHistory } from "@/components/code-history";
import { HowItWorks } from "@/components/how-it-works";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Gamepad2, Shield, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Code, Spin } from "@shared/schema";
import { useState, useEffect } from "react";

const COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;

export default function Home() {
  const [timeUntilNextSpin, setTimeUntilNextSpin] = useState<number | null>(null);

  const { data: codes = [], isLoading: codesLoading } = useQuery<Code[]>({
    queryKey: ["/api/codes/active"],
  });

  const { data: spins = [], isLoading: spinsLoading } = useQuery<Spin[]>({
    queryKey: ["/api/spins"],
  });

  const { data: canSpinData, isLoading: canSpinLoading } = useQuery<{
    canSpin: boolean;
    lastSpinAt: string | null;
    nextSpinAt: string | null;
  }>({
    queryKey: ["/api/can-spin"],
  });

  const spinMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/spin");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/spins"] });
      queryClient.invalidateQueries({ queryKey: ["/api/can-spin"] });
    },
  });

  useEffect(() => {
    if (canSpinData?.nextSpinAt) {
      const nextSpin = new Date(canSpinData.nextSpinAt).getTime();
      const updateTimer = () => {
        const now = Date.now();
        const diff = nextSpin - now;
        setTimeUntilNextSpin(diff > 0 ? diff : null);
      };
      updateTimer();
      const interval = setInterval(updateTimer, 1000);
      return () => clearInterval(interval);
    } else {
      setTimeUntilNextSpin(null);
    }
  }, [canSpinData]);

  const handleSpin = async (): Promise<Spin | null> => {
    try {
      const result = await spinMutation.mutateAsync();
      return result;
    } catch (error) {
      console.error("Spin failed:", error);
      return null;
    }
  };

  const lastSpin = spins.length > 0 ? spins[0] : null;
  // API already returns only active codes
  const activeCodes = codes;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Gamepad2 className="w-6 h-6 text-primary" />
            </div>
            <span className="font-pixel text-xs sm:text-sm text-primary">AlphaCore</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/admin">
              <Button variant="ghost" size="icon" data-testid="button-admin">
                <Shield className="w-5 h-5" />
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main>
        <section className="relative py-12 sm:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute top-20 left-10 w-20 h-20 bg-primary rounded-lg transform rotate-12" />
            <div className="absolute top-40 right-20 w-16 h-16 bg-primary rounded-lg transform -rotate-6" />
            <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-primary rounded-lg transform rotate-45" />
          </div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Novo código toda semana!</span>
              </div>
              <h1 className="font-pixel text-xl sm:text-3xl md:text-4xl mb-4 leading-relaxed">
                Roleta de Códigos
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Gire a roleta e ganhe códigos exclusivos para usar no servidor Minecraft.
                Você pode girar uma vez a cada 7 dias!
              </p>
            </div>

            <RouletteWheel
              codes={activeCodes}
              canSpin={canSpinData?.canSpin ?? false}
              lastSpin={lastSpin && !canSpinData?.canSpin ? lastSpin : null}
              timeUntilNextSpin={timeUntilNextSpin}
              onSpin={handleSpin}
              isLoading={codesLoading || canSpinLoading}
            />
          </div>
        </section>

        <section className="py-12 border-t bg-muted/30">
          <div className="container mx-auto px-4">
            <HowItWorks />
          </div>
        </section>

        <section className="py-12 border-t">
          <div className="container mx-auto px-4">
            <CodeHistory spins={spins} isLoading={spinsLoading} />
          </div>
        </section>
      </main>

      <footer className="border-t py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            AlphaCore &copy; {new Date().getFullYear()} - Todos os direitos reservados
          </p>
        </div>
      </footer>
    </div>
  );
}
