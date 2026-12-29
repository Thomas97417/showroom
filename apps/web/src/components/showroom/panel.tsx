import { X } from "lucide-react";
import type { ReactNode } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";
import { cn } from "@/lib/utils";

export function Panel({
  title,
  onClose,
  wide,
  children,
}: {
  title: string;
  onClose: () => void;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <Dialog.Root
      defaultOpen
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        className={cn("showroom-theme showroom-panel border bg-card", wide && "max-w-4xl")}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-card/95 py-4 pr-4 pl-6 backdrop-blur-md">
          <Dialog.Title className="text-xl font-bold tracking-tight">{title}</Dialog.Title>
          <Dialog.Close className="icon-action" aria-label={m.close()}>
            <X />
          </Dialog.Close>
        </div>
        <div className="p-5 sm:p-6">{children}</div>
      </DialogContent>
    </Dialog.Root>
  );
}
