import type { ReactNode } from "react"

interface CardProps {
    children?: ReactNode;
    title?: string;
    content?: string;
    image?: string;
}

export function Card({children}: CardProps) {
    return (
        <div className="w-full sm:w-full md:w-[350px] w-full sm:w-full md:w-[520px] lg:w-[720px] min-h-[250px] p-4 border border-gray-300 rounded-lg">
            {children}
        </div>
    )
}

export function CardHeader({children}: CardProps) {
    return (
        <div className="w-full flex justify-start gap-4">
            {children}
        </div> 
    )
}

export function CardTitle({ ...props }: CardProps) {
    return (
        <h1 className="text-lg font-semibold">
            {props.title}
        </h1>
    )
}

export function CardContent({ ...props }: CardProps) {
    return (
        <div className="w-full flex flex-col justify-start items-start mt-5 gap-2 text-left">
            {props.children}
            <p>{props.content}</p>
        </div>
    )
}

export function CardFooter({ ...props }: CardProps) {
    return (
        <div className="flex justify-end items-center h-[100px] gap-4">
            {props.children}
        </div>
    )
}