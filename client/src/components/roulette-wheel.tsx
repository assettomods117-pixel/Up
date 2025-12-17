import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, Check, Sparkles, Gift, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Code, Spin } from "@shared/schema";

interface RouletteWheelProps {
  codes: Code[];
  canSpin: boolean;
  lastSpin: Spin | null;
  timeUntilNextSpin: number | null;
  onSpin: () => Promise<Spin | null>;
  isLoading: boolean;
}

const RARITY_COLORS: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  common: { 
    bg: "bg-slate-500/20", 
    border: "border-slate-400", 
    text: "text-slate-300",
    glow: "shadow-slate-500/50"
  },
  rare: { 
    bg: "bg-blue-500/20", 
    border: "border-blue-400", 
    text: "text-blue-300",
    glow: "shadow-blue-500/50"
  },
  epic: { 
    bg: "bg-purple-500/20", 
    border: "border-purple-400", 
    text: "text-purple-300",
    glow: "shadow-purple-500/50"
  },
  legendary: { 
    bg: "bg-amber-500/20", 
    border: "border-amber-400", 
    text: "text-amber-300",
    glow: "shadow-amber-500/50"
  },
};

const RARITY_LABELS: Record<string, string> = {
  common: "Comum",
  rare: "Raro",
  epic: "Épico",
  legendary: "Lendário",
};

export function RouletteWheel({ 
  codes, 
  canSpin, 
  lastSpin, 
  timeUntilNextSpin, 
  onSpin,
  isLoading 
}: RouletteWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [wonCode, setWonCode] = useState<Spin | null>(lastSpin);
  const [copied, setCopied] = useState(false);
  const [displayCodes, setDisplayCodes] = useState<Code[]>([]);
  const [spinOffset, setSpinOffset] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    if (codes.length > 0) {
      const repeated = [];
      for (let i = 0; i < 50; i++) {
        repeated.push(...codes);
      }
      setDisplayCodes(repeated);
    }
  }, [codes]);

  useEffect(() => {
    if (lastSpin) {
      setWonCode(lastSpin);
    }
  }, [lastSpin]);

  const handleSpin = async () => {
    if (!canSpin || isSpinning || codes.length === 0) return;

    setIsSpinning(true);
    setWonCode(null);

    const winningIndex = Math.floor(Math.random() * codes.length) + (codes.length * 25);
    const itemWidth = 160;
    const offset = winningIndex * itemWidth + (itemWidth / 2) - 200;
    
    setSpinOffset(-offset);

    setTimeout(async () => {
      const result = await onSpin();
      if (result) {
        setWonCode(result);
        toast({
          title: "Parabéns!",
          description: `Você ganhou: ${result.codeName}`,
        });
      }
      setIsSpinning(false);
    }, 4000);
  };

  const copyCode = async () => {
    if (!wonCode) return;
    await navigator.clipboard.writeText(wonCode.code);
    setCopied(true);
    toast({
      title: "Código copiado!",
      description: "Use no servidor Minecraft.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days}d ${hours % 24}h ${minutes % 60}m`;
    }
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
    }
    if (minutes > 0) {
      return `${minutes}m ${seconds % 60}s`;
    }
    return `${seconds}s`;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="relative overflow-hidden rounded-xl border-4 border-primary/30 bg-card/50 backdrop-blur-sm p-6">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-primary to-transparent z-20 pointer-events-none" />
        <div className="absolute left-1/2 top-0 -translate-x-1/2 z-30">
          <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-primary drop-shadow-lg" />
        </div>

        <div className="relative h-40 overflow-hidden">
          <motion.div
            className="flex items-center gap-4 absolute"
            animate={{ x: spinOffset }}
            transition={isSpinning ? { 
              duration: 4, 
              ease: [0.17, 0.67, 0.12, 0.99] 
            } : { 
              duration: 0 
            }}
            style={{ left: "50%" }}
          >
            {displayCodes.map((code, index) => {
              const rarity = RARITY_COLORS[code.rarity] || RARITY_COLORS.common;
              return (
                <div
                  key={`${code.id}-${index}`}
                  className={`flex-shrink-0 w-36 h-32 rounded-lg border-2 ${rarity.border} ${rarity.bg} flex flex-col items-center justify-center p-3 transition-all duration-200`}
                >
                  <Gift className={`w-8 h-8 ${rarity.text} mb-2`} />
                  <p className={`text-sm font-bold ${rarity.text} text-center truncate w-full`}>
                    {code.name}
                  </p>
                  <span className={`text-xs ${rarity.text} opacity-70 mt-1`}>
                    {RARITY_LABELS[code.rarity]}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-6">
        {canSpin && !wonCode ? (
          <Button
            size="lg"
            onClick={handleSpin}
            disabled={isSpinning || codes.length === 0}
            className="font-pixel text-sm px-12 py-6 animate-pulse-glow"
            data-testid="button-spin"
          >
            {isSpinning ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Girando...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                GIRAR ROLETA
              </>
            )}
          </Button>
        ) : timeUntilNextSpin !== null && timeUntilNextSpin > 0 ? (
          <Card className="p-6 text-center bg-muted/50">
            <p className="text-muted-foreground mb-2">Próxima roleta disponível em:</p>
            <p className="font-pixel text-2xl text-primary" data-testid="text-countdown">
              {formatTime(timeUntilNextSpin)}
            </p>
          </Card>
        ) : null}

        <AnimatePresence>
          {wonCode && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              className="w-full max-w-md"
            >
              <Card className={`p-6 border-2 ${RARITY_COLORS[wonCode.rarity]?.border || 'border-primary'} ${RARITY_COLORS[wonCode.rarity]?.bg || 'bg-primary/20'} shadow-lg ${RARITY_COLORS[wonCode.rarity]?.glow || ''}`}>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <Gift className={`w-6 h-6 ${RARITY_COLORS[wonCode.rarity]?.text || 'text-primary'}`} />
                    <span className={`text-sm font-semibold ${RARITY_COLORS[wonCode.rarity]?.text || 'text-primary'}`}>
                      {RARITY_LABELS[wonCode.rarity]}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2" data-testid="text-won-name">
                    {wonCode.codeName}
                  </h3>
                  <div className="flex items-center justify-center gap-2 bg-background/50 rounded-lg p-3 mt-4">
                    <code className="font-mono text-lg font-bold text-foreground" data-testid="text-won-code">
                      {wonCode.code}
                    </code>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={copyCode}
                      data-testid="button-copy-code"
                    >
                      {copied ? (
                        <Check className="w-5 h-5 text-green-500" />
                      ) : (
                        <Copy className="w-5 h-5" />
                      )}
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    Use este código no servidor Minecraft!
                  </p>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
