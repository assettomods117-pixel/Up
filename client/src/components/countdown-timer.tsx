import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Clock } from "lucide-react";

interface CountdownTimerProps {
  targetTime: number;
  onComplete?: () => void;
}

export function CountdownTimer({ targetTime, onComplete }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = Date.now();
      const difference = targetTime - now;

      if (difference <= 0) {
        onComplete?.();
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetTime, onComplete]);

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-card border border-border rounded-lg p-3 min-w-[60px] sm:min-w-[80px]">
        <span className="font-pixel text-xl sm:text-3xl text-primary tabular-nums">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-xs sm:text-sm text-muted-foreground mt-2 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );

  return (
    <Card className="p-6 bg-card/50 backdrop-blur-sm">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Clock className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">Próxima Roleta</h3>
      </div>
      <div className="flex items-center justify-center gap-2 sm:gap-4">
        <TimeBlock value={timeLeft.days} label="Dias" />
        <span className="font-pixel text-2xl text-muted-foreground">:</span>
        <TimeBlock value={timeLeft.hours} label="Horas" />
        <span className="font-pixel text-2xl text-muted-foreground">:</span>
        <TimeBlock value={timeLeft.minutes} label="Min" />
        <span className="font-pixel text-2xl text-muted-foreground">:</span>
        <TimeBlock value={timeLeft.seconds} label="Seg" />
      </div>
    </Card>
  );
}
