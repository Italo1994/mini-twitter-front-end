import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    label: string;
    classes?: string;
}

export function Button({...props}: ButtonProps) {
    return (
        <button className={`rounded-[50px] cursor-pointer mb-2 ${props.classes}`} {...props}>{props.label}</button>
    )
}