import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"
import { getPosts, handleEdit, handleDelete } from "../services/postservice";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../components/Card/Card";
import { Header } from "../components/Header/Header";
import { Input } from "../components/Input/Input";
import { CreatePost } from "../components/CreatePost/CreatePost";
import { Button } from "../components/Button/Button";

import type { Post } from "../models/postModel";

import { toggleLike } from "../services/postservice";
import { HeartIcon } from "../components/HeartIcon/HeartIcon";
import { Footer } from "../components/Footer/Footer";

export function TimelinePage() {
    const navigate = useNavigate();

    const [posts, setPosts] = useState<Post[]>([]);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);

                const data = await getPosts(page, search);

                setPosts(data.posts);
                

                console.log("posts: ", data.posts);

            } catch(error) {
                console.log("Erro ao buscar posts: ", error);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [page, search]);

    function formatDate(date: string) {
        return new Date(date).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });
    }

    function handleLogOut() {
        localStorage.removeItem("token");
        navigate("/");
    }

    function getUserIdFromToken() {
        const token = localStorage.getItem("token");

        if (!token) return null;

        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.sub;
    }

    return (
        <>
        <div className="flex flex-col justify-center items-center">
            <Header
                title="Mini Twitter"
                search={
                    <Input
                        type="text"
                        placeholder="Buscar por post..."
                        classes="lg:w-[60%]"
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                    />
                }
            />

            <CreatePost />

            {loading && (
                <span>carregando</span>
            )}


            <div className="min-h-screen w-full flex flex-col gap-6 justify-center items-center p-4">
                {posts.map(item => {
                   const userId = getUserIdFromToken();
                   return (
                    <Card key={item.id}>
                        <CardHeader>
                            <span className="font-bold">{item.authorName}</span> 
                            <span className="text-gray-400">@{item.authorName.trim()}</span>
                            <span className="text-gray-400">{formatDate(item.createdAt)}</span>
                        </CardHeader>
                        <CardContent>
                            <CardTitle title={item.title} />
                            <p>{item.content}</p>
                            {item.image && (
                                <img src={item.image} width="100%" />
                            )}
                        </CardContent>
                        <CardFooter>
                            <div className="w-full">
                                <button
                                    onClick={() => toggleLike(item.id, item.likedByUser, setPosts)}
                                    className="flex items-center gap-1"
                                    >
                                    <HeartIcon liked={item.likedByUser} />

                                    <span>{item.likesCount}</span>
                                </button>
                            </div>
                            {item.authorId === parseInt(userId) && (
                            <>
                                <Button type="button" label="Deletar" classes="bg-red-400 py-2 px-5" onClick={() => handleDelete(item.id, setPosts)} />
                                <Button type="button" label="Editar" classes="border border-black text-black-400 py-2 px-5" onClick={() => handleEdit(item, setPosts)} />
                            </>
                            )}
                        </CardFooter>
                    </Card>
                   ) 
                })}

                {posts.length === 0 && (
                    <p className="text-red-400">Nenhum post encontrado</p>
                )}
            </div>
        </div>
        <Footer>
            
            <h1 className="lg:flex lg:justify-start lg:col-span-1 text-xl text-blue-500 font-semibold mb-4 lg:pl-17">Mini Twitter</h1>
            <Button label="Sair" classes="bg-gray-400 py-2 px-5" onClick={handleLogOut}>Sair</Button>
        </Footer>
        </>
    )
}