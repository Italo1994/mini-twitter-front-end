import type { ReactNode } from "react";

interface FooterProps {
    children?: ReactNode;
}

export function Footer({ ...props }: FooterProps) {
    return (
        <div className="flex justify-between items-center w-full h-[100px] pr-17 mt-10">
            {props.children}
        </div>
    )
}