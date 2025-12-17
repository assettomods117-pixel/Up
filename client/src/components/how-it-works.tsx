import { Card } from "@/components/ui/card";
import { Dice6, Clock, Gift } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Dice6,
      title: "Gire a Roleta",
      description: "Clique no botão para girar a roleta e tentar a sorte. Cada código tem sua raridade!",
    },
    {
      icon: Clock,
      title: "Aguarde 7 Dias",
      description: "Após girar, aguarde 7 dias para poder girar novamente e ganhar um novo código.",
    },
    {
      icon: Gift,
      title: "Use no Minecraft",
      description: "Copie o código e use no servidor Minecraft para resgatar seu prêmio exclusivo!",
    },
  ];

  return (
    <section className="py-12">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">
        Como Funciona
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step, index) => (
          <Card
            key={index}
            className="p-6 text-center hover-elevate"
            data-testid={`card-step-${index + 1}`}
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <step.icon className="w-8 h-8 text-primary" />
            </div>
            <div className="font-pixel text-xs text-primary mb-2">
              Passo {index + 1}
            </div>
            <h3 className="text-lg font-bold mb-2">{step.title}</h3>
            <p className="text-muted-foreground text-sm">{step.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
