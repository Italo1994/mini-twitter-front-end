import { useState } from "react";
import { api } from "../../api";
import { Input } from "../Input/Input";
import { Button } from "../Button/Button";

export function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const imageUrl = "";

      // ✅ validação de tamanho
      if (imageFile) {
        if (imageFile.size > 5 * 1024 * 1024) {
          alert("Imagem maior que 5MB");
          return;
        }
      }

      await api.post("/posts", {
        title,
        content,
        image: imageUrl,
      });

      alert("Post criado!");
      window.location.reload();
    } catch (error) {
      console.error("error: ", error);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center border border-gray-300 rounded-md shadow-lg mb-10 w-full sm:w-full md:w-[520px] lg:w-[720px]">
      <Input 
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        classes="w-full sm:w-full md:w-[520px] lg:w-[720px] border outline-0"
      />

      <textarea
        placeholder="E aí, o que está rolando?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full sm:w-full md:w-[520px] lg:w-[720px] min-h-[200px] p-4 outline-0 border-b border-gray-300"
      />

      <div className="flex justify-between items-center w-full p-4">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          if (e.target.files) {
            setImageFile(e.target.files[0]);
          }
        }}
      />

      <Button label="Postar" classes="py-2 px-5 rounded-[50px] bg-blue-400 text-white cursor-pointer" type="submit" />
      </div>
    </form>
  );
}