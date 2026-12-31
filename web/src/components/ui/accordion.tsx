
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

function Accordion({
                     className,
                     ...props
                   }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn(
        "flex w-full flex-col border-t border-[#DCD8CE]",
        className
      )}
      {...props}
    />
  )
}

function AccordionItem({
                         className,
                         ...props
                       }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "border-b border-[#DCD8CE]",
        className
      )}
      {...props}
    />
  )
}

function AccordionTrigger({
                            className,
                            children,
                            ...props
                          }: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex w-full">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger flex w-full items-center gap-3",
          "py-6 text-left outline-none",
          "transition-colors duration-200",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-inset focus-visible:ring-[#526D5B]",
          "disabled:pointer-events-none disabled:opacity-50",
          className
        )}
        {...props}
      >
        {children}

        <span
          data-slot="accordion-trigger-icon"
          className={cn(
            "ml-auto flex size-[30px] shrink-0 items-center justify-center",
            "rounded-full border border-[#D6D1C4]",
            "text-[#77766C]",
            "transition-all duration-300 ease-out",
            "group-aria-expanded/accordion-trigger:rotate-180",
            "group-aria-expanded/accordion-trigger:bg-[#EAE7DD]"
          )}
        >
          <ChevronDownIcon className="size-4" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
                            className,
                            children,
                            ...props
                          }: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className={cn(
        "h-(--accordion-panel-height) overflow-hidden",
        "text-sm text-[#55574F]",
        "transition-[height] duration-300 ease-in-out",
        "data-[starting-style]:h-0",
        "data-[ending-style]:h-0"
      )}
      {...props}
    >
      <div
        className={cn(
          "pb-6 pl-10 pr-10 pt-0",
          "leading-relaxed",
          "[&_a]:underline [&_a]:underline-offset-4",
          "[&_a]:transition-colors [&_a]:hover:text-[#29483B]",
          "[&_p:not(:last-child)]:mb-3",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
}
