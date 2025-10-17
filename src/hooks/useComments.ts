import { useState, useEffect } from "react";
import type { Comment } from "../types/comment";

const useComments = () => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState<boolean>(true);

  const searchById = (id: number) => {
    fetch(`https://jsonplaceholder.typicode.com/comments/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("No encontrado");
        return res.json();
      })
      .then((data) => setComments([data]))
      .catch(() => setError("Comentario no encontrado"));
  };

  useEffect(() => {
    const getComments = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/comments?postId=1&_limit=20");
        const data = await response.json();
        setComments(data);
      } catch (error) {
        setError("Error al cargar comentarios");
      } finally {
        setLoading(false);
      }
    };
    getComments();
  }, []);

  return { comments, error, loading, searchById };
};

export default useComments;