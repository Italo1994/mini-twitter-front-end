import { z } from 'zod';
import axios from 'axios';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "../Button/Button";
import { Input } from "../Input/Input";

import { loginSchema } from "../../schema/loginSchema";
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

type LoginFormData = z.infer<typeof loginSchema>;


export function LoginForm() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if(token) {
      navigate("/timeline")
    }
  }, []);

  const {
      register,
      handleSubmit,
      formState: { errors }
    } = useForm<LoginFormData>({
      resolver: zodResolver(loginSchema)
    });
  
    async function onSubmit(data: LoginFormData) {
      try {
        const response = await axios.post(
          "http://localhost:3000/auth/login",
          data
        );

        const token = response.data.token;
        localStorage.setItem("token", token);

        navigate("/timeline")
      } catch(e) {
        console.log(e)
      }
    }
  
    useForm({
      resolver: zodResolver(loginSchema)
    });

  return (
    <form className="flex flex-col gap-y-4 sm:w-full md:w-full" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col justify-start items-start">
        <h2 className="text-md text-blue-500 dark:text-blue-500 font-semibold">Olá, de novo!</h2>
        <p className="text-sm sm:text-md">Por favor, insira os seus dados para fazer login.</p>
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
        <label className="text-sm text-gray mb-1">Senha</label>
        <Input type="password" placeholder="Insira a sua senha" classes="w-full" {...register("password")} />

        {errors.password && (
          <span className="text-red-500 text-xs mt-1">
            {errors.password.message}
          </span>
        )}
      </div>

      <Button label="Continuar" type="submit" classes="bg-blue-400 p-4 text-white" />

      <div className="w-[70%] self-center">
        <p className="text-center text-sm text-black-400 mb-2">Ao clicar em continuar, você concorda com nossos <span className="underline">Termos de Serviço e Política de Privacidade</span></p>
      </div>
    </form>
  );
}