import { Check } from "lucide-react";

const steps = ["Status 1", "New", "Working", "Nurturing", "Converted"];

const StatusPath = () => {
  const activeIndex = 0;

  return (
    <div className="flex items-center w-full bg-card rounded-full p-1 border border-border overflow-hidden">
      {steps.map((step, index) => {
        const isComplete = index < activeIndex;
        const isActive = index === activeIndex;
        const isPast = index <= activeIndex;

        return (
          <div
            key={step}
            className={`
              relative flex items-center justify-between flex-1 px-4 py-2.5 text-sm font-medium cursor-pointer transition-colors
              ${isActive ? "bg-success text-success-foreground rounded-full" : ""}
              ${isComplete ? "bg-success/10 text-success" : ""}
              ${!isPast ? "text-muted-foreground" : ""}
            `}
          >
            <span className="truncate">{step}</span>
            <div
              className={`
                w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ml-2
                ${isActive ? "border-success-foreground bg-success-foreground/20" : ""}
                ${isComplete ? "border-success bg-success" : ""}
                ${!isPast ? "border-border bg-card" : ""}
              `}
            >
              {(isComplete || isActive) && (
                <Check className="w-3 h-3" />
              )}
            </div>
            {index < steps.length - 1 && !isActive && (
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[16px] border-t-transparent border-b-[16px] border-b-transparent border-l-[10px] border-l-border z-10 translate-x-[10px]" />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StatusPath;
