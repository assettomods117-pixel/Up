import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, Check, History, Gift } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Spin } from "@shared/schema";

interface CodeHistoryProps {
  spins: Spin[];
  isLoading: boolean;
}

const RARITY_COLORS: Record<string, { bg: string; text: string; badge: string }> = {
  common: { bg: "bg-slate-500/10", text: "text-slate-400", badge: "bg-slate-500/20 text-slate-300" },
  rare: { bg: "bg-blue-500/10", text: "text-blue-400", badge: "bg-blue-500/20 text-blue-300" },
  epic: { bg: "bg-purple-500/10", text: "text-purple-400", badge: "bg-purple-500/20 text-purple-300" },
  legendary: { bg: "bg-amber-500/10", text: "text-amber-400", badge: "bg-amber-500/20 text-amber-300" },
};

const RARITY_LABELS: Record<string, string> = {
  common: "Comum",
  rare: "Raro",
  epic: "Épico",
  legendary: "Lendário",
};

export function CodeHistory({ spins, isLoading }: CodeHistoryProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { toast } = useToast();

  const copyCode = async (code: string, id: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedId(id);
    toast({
      title: "Código copiado!",
      description: "Use no servidor Minecraft.",
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-4 animate-pulse">
            <div className="h-6 bg-muted rounded w-3/4 mb-3" />
            <div className="h-4 bg-muted rounded w-1/2 mb-2" />
            <div className="h-8 bg-muted rounded w-full" />
          </Card>
        ))}
      </div>
    );
  }

  if (spins.length === 0) {
    return (
      <Card className="p-8 text-center">
        <History className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <h3 className="text-lg font-semibold mb-2">Nenhum código ainda</h3>
        <p className="text-muted-foreground">
          Gire a roleta para ganhar seu primeiro código!
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <History className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-bold">Seus Códigos</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {spins.map((spin) => {
          const rarity = RARITY_COLORS[spin.rarity] || RARITY_COLORS.common;
          return (
            <Card
              key={spin.id}
              className={`p-4 ${rarity.bg} border hover-elevate`}
              data-testid={`card-code-${spin.id}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Gift className={`w-5 h-5 ${rarity.text}`} />
                  <h3 className="font-semibold truncate">{spin.codeName}</h3>
                </div>
                <Badge variant="secondary" className={rarity.badge}>
                  {RARITY_LABELS[spin.rarity]}
                </Badge>
              </div>
              <div className="flex items-center gap-2 bg-background/50 rounded-lg p-2">
                <code className="font-mono text-sm flex-1 truncate">{spin.code}</code>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => copyCode(spin.code, spin.id)}
                  data-testid={`button-copy-${spin.id}`}
                >
                  {copiedId === spin.id ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Obtido em {format(new Date(spin.spunAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
              </p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
