import { z } from "zod";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { registerSchema } from "../../schema/registerSchema";

import { Button } from "../Button/Button";
import { Input } from "../Input/Input";

type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema)
  });

  async function onSubmit(data: RegisterFormData) {
    try {
      const response = await axios.post(
        "http://localhost:3000/auth/register",
        data
      );

      console.log(response.data)
    } catch(e) {
      console.log(e)
    }
    
  }

  useForm({
    resolver: zodResolver(registerSchema)
  });

  return (
    <form className="form flex flex-col gap-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col justify-start items-start">
        <h2 className="text-md text-blue-500 font-semibold">Olá, vamos começar!</h2>
        <p className="text-md">Por favor, insira os dados solicitados para fazer cadastro.</p>
      </div>

      <div className="flex flex-col justify-start items-start">
        <label className="text-sm text-gray-500 mb-1">Nome</label>
        <Input type="text" placeholder="Insira o seu nome" classes="w-full" {...register("name")} />

        {errors.name && (
          <span className="text-red-500 text-xs mt-1">
            {errors.name.message}
          </span>
        )}
      </div>

      <div className="flex flex-col justify-start items-start">
        <label className="text-sm text-gray-500 mb-1">E-mail</label>
        <Input type="email" placeholder="Insira o seu e-mail" classes="w-full" {...register("email")} />

        {errors.email && (
          <span className="text-red-500 text-xs mt-1">
            {errors.email.message}
          </span>
        )}
      </div>

      <div className="flex flex-col justify-start items-start">
        <label className="text-sm text-gray-500 mb-1">Senha</label>
        <Input type="password" placeholder="Insira a sua senha" classes="w-full" {...register("password")} />

        {errors.password && (
          <span className="text-red-500 text-xs mt-1">
            {errors.password.message}
          </span>
        )}
      </div>

      <Button label="Continuar" type="submit" classes="bg-blue-400 p-4 text-white" />

      <div className="w-[70%] self-center mb-4">
        <p className="text-center text-sm text-black-400">Ao clicar em continuar, você concorda com nossos <span className="underline">Termos de Serviço e Política de Privacidade</span></p>
      </div>
    </form>
  );
}