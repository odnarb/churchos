import type { AnchorHTMLAttributes, MouseEvent, PropsWithChildren } from "react";

interface AppLinkProps
  extends PropsWithChildren,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> {
  href: string;
  navigate: (pathname: string) => void;
}

export function AppLink({ children, className, href, navigate, ...anchorProps }: AppLinkProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    navigate(href);
  };

  return (
    <a {...anchorProps} className={className} href={href} onClick={onClick}>
      {children}
    </a>
  );
}
