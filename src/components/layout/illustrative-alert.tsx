import type { ReactNode } from "react"
import { Info } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { cn } from "@/lib/utils"

interface IllustrativeAlertProps {
  title: string
  children: ReactNode
  className?: string
}

export function IllustrativeAlert({ title, children, className }: IllustrativeAlertProps) {
  return (
    <Alert role="note" className={cn("border-warning/25 bg-warning/5", className)}>
      <Info className="text-warning" aria-hidden="true" />
      <div>
        <AlertTitle className="text-[11px] font-semibold text-foreground">{title}</AlertTitle>
        <AlertDescription className="mt-1 text-[10px] leading-relaxed">{children}</AlertDescription>
      </div>
    </Alert>
  )
}
