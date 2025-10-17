import useComments from "../hooks/useComments";
import CommentList from "../components/CommentList";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const { comments, loading, error, searchById } = useComments();

  if (loading) return <p>Cargando comentarios...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <h1>Comentarios</h1>
      <SearchBar onSearch={searchById} />
      <CommentList comments={comments} />
    </>
  );
};

export default Home;
