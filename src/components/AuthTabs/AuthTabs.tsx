import { useState } from "react";
import { LoginForm } from "../LoginForm/LoginForm";
import { RegisterForm } from "../RegisterForm/RegisterForm";

export function AuthTabs() {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  return (
    <div className="lg:w-[520px] sm:w-full md:w-full mx-auto mt-5 p-4 ">

      <h1 className="text-3xl text-center text-blue-500 dark:text-blue font-bold mb-10">
        Mini Twitter
      </h1>

      {/* Tabs */}
      <div className="flex border-b border-gray-300">
        
        <button
          onClick={() => setActiveTab("login")}
          className={`flex-1 pb-3 text-center font-medium
          ${
            activeTab === "login"
              ? "border-b-4 border-blue-500 text-blue-500"
              : "border-b-4 border-transparent text-gray-500"
          }`}
        >
          Login
        </button>

        <button
          onClick={() => setActiveTab("register")}
          className={`flex-1 pb-3 text-center font-medium
          ${
            activeTab === "register"
              ? "border-b-4 border-blue-500 text-blue-500"
              : "border-b-4 border-transparent text-gray-500"
          }`}
        >
          Cadastrar
        </button>

      </div>

      {/* Conteúdo */}
      <div className="mt-8">
        {activeTab === "login" ? <LoginForm /> : <RegisterForm />}
      </div>

    </div>
  );
}