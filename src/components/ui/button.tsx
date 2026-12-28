import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** The app's buttons: a soft fill and no border. White is for the one main action of a view. */
const buttonVariants = cva(
  "focus-ring inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-lg text-sm font-medium tracking-[-0.01em] whitespace-nowrap select-none transition-[background-color,color,scale] duration-(--motion-press) ease-(--ease) active:scale-[0.97] motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-45 data-disabled:pointer-events-none data-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-paper text-ink hover:bg-paper/90 active:bg-paper/80",
        secondary: "bg-fill text-foreground hover:bg-fill-strong active:bg-fill-press",
        ghost: "text-muted-foreground hover:bg-fill hover:text-foreground active:bg-fill-press aria-pressed:bg-fill-strong aria-pressed:text-foreground",
      },
      size: {
        sm: "h-8 gap-1.5 px-3.5 text-xs",
        default: "h-9 px-4",
        lg: "h-10 px-5 text-[15px]",
        // a whole sentence, that may take two lines
        say: "min-h-11 w-full justify-between gap-3 px-4 py-2 text-left text-[15px] whitespace-normal",
        icon: "size-9 rounded-full",
        "icon-sm": "size-8 rounded-full",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({ className, variant, size, ...props }: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return <ButtonPrimitive data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
