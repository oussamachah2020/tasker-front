import {
  AlertCircleIcon,
  CheckCircle2Icon,
  InfoIcon,
  AlertTriangleIcon,
  LucideIcon,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type AlertVariant = "default" | "destructive" | "success" | "warning" | "info";

type Props = {
  variant?: AlertVariant;
  title: string;
  description?: string;
  listItems?: string[];
  icon?: LucideIcon;
  className?: string;
};

const variantConfig: Record<
  AlertVariant,
  { icon: LucideIcon; variant: "default" | "destructive" }
> = {
  default: { icon: InfoIcon, variant: "default" },
  destructive: { icon: AlertCircleIcon, variant: "destructive" },
  success: { icon: CheckCircle2Icon, variant: "default" },
  warning: { icon: AlertTriangleIcon, variant: "default" },
  info: { icon: InfoIcon, variant: "default" },
};

export function ReusableAlert({
  variant = "default",
  title,
  description,
  listItems,
  icon,
  className,
}: Props) {
  const config = variantConfig[variant];
  const Icon = icon || config.icon;

  return (
    <Alert variant={config.variant} className={className}>
      <Icon className="h-4 w-4" />
      <AlertTitle>{title}</AlertTitle>
      {(description || listItems) && (
        <AlertDescription>
          {description && <p>{description}</p>}
          {listItems && listItems.length > 0 && (
            <ul className="mt-2 list-inside list-disc text-sm space-y-1">
              {listItems.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}
        </AlertDescription>
      )}
    </Alert>
  );
}
