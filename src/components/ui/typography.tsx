import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

const PageHeading = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h1
    ref={ref}
    className={cn(
      "text-lg md:text-2xl tracking-wide font-redhatMedium text-secondarytext",
      className,
    )}
    {...props}
  />
));
PageHeading.displayName = "PageHeading";

const SectionHeader = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-lg md:text-2xl tracking-wide font-redhatMedium text-secondarytext", className)}
    {...props}
  />
));
SectionHeader.displayName = "SectionHeader";

const SectionDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("mt-1 text-sm leading-6 font-redhatRegular text-secondary700", className)}
    {...props}
  />
));
SectionDescription.displayName = "SectionDescription";

const MessageText = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm text-gray-700", className)} {...props} />
));
MessageText.displayName = "MessageText";

const TypographyH2 = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn("font-pangrammedium text-secondarytext tracking-wide text-lg md:text-2xl", className)}
    {...props}
  />
));
TypographyH2.displayName = "TypographyH2";

const TypographyP = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("leading-7 font-pangramregular text-secondarytext text-base", className)} {...props} />
));
TypographyP.displayName = "TypographyP";

type LinkProps = React.ComponentProps<typeof Link>;
const TextLink = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, ...props }, ref) => {
    return (
      <Link
        ref={ref}
        className={cn("font-semibold text-blue-600 hover:underline", className)}
        {...props}
      />
    );
  },
);

TextLink.displayName = "TextLink";

export {
  MessageText, PageHeading, SectionDescription, SectionHeader, TextLink, TypographyH2, TypographyP
};
