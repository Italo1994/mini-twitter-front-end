import type { ReactNode } from "react"

interface HeaderProps {
  title: string;
  search?: ReactNode;
}

export function Header({ title, search }: HeaderProps) {
  return (
    <div className="flex-col lg:grid lg:grid-cols-4 items-center w-full mb-4 lg:p-4 lg:pl-17 shadow-md">
      <div className="lg:flex lg:justify-start lg:col-span-1 text-xl text-blue-500 font-semibold mb-4">
        <h2>{title}</h2>
      </div>
      <div className="lg:flex lg:justify-start col-span-3 pl-3 mb-4">
        {search}
      </div>

    </div>
  );
}