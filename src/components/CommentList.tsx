import CommentCard from "./CommentCard";
import type { Comment } from "../types/comment";

const CommentList = ({ comments }: { comments: Comment[] }) => (
  <>
    {comments.map((comment) => (
      <CommentCard key={comment.id} comment={comment} />
    ))}
  </>
);

export default CommentList;
