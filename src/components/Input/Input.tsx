import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    classes?: string;
}

export function Input({ ...props } : InputProps) {
    return (
        <input className={`p-4 border border-gray-300 rounded-md ${props.classes}`} {...props} />
    )
}