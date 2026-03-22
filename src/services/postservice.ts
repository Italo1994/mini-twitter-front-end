import { api } from "../api";
import type { Post } from "../models/postModel";

export async function getPosts(page: number, search: string) {
    const response = await api.get("/posts", {
        params: {
            page,
            search
        },
    });

    return response.data;
}

export async function handleEdit(post: Post, setPosts: React.Dispatch<React.SetStateAction<Post[]>>) {
        const newTitle = prompt("Título:", post.title);
        const newContent = prompt("Conteúdo:", post.content);

        if (!newTitle || !newContent) return;

        try {
            await api.put(`/posts/${post.id}`, {
            title: newTitle,
            content: newContent,
            });

            // atualizar UI
            setPosts(prev =>
            prev.map(p =>
                p.id === post.id ? { ...p, title: newTitle, content: newContent } : p
            )
            );

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            if (error.response?.status === 403) {
            alert("Você não pode editar este post.");
            }
        }
    }

export async function handleDelete(
  postId: number,
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>
) {
  try {
    await api.delete(`/posts/${postId}`);

    setPosts(prev => prev.filter(p => p.id !== postId));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.response?.status === 403) {
      alert("Você não tem permissão para deletar este post.");
    } else {
      console.error(error);
    }
  }
}

export async function toggleLike(
  postId: number,
  liked: boolean,
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>
) {
  try {
    if (liked) {
      await api.delete(`/posts/${postId}/like`);
    } else {
      await api.post(`/posts/${postId}/like`);
    }

    setPosts(prev =>
      prev.map(p =>
        p.id === postId
          ? {
              ...p,
              likedByUser: !liked,
              likesCount: liked ? p.likesCount - 1 : p.likesCount + 1,
            }
          : p
      )
    );

  } catch (error) {
    console.error("Erro ao curtir/descurtir", error);
  }
}