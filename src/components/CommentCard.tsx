import type { Comment } from "../types/comment";

type Props = { comment: Comment };

const CommentCard = ({ comment }: Props) => (
  <div>
    <h3>{comment.name}</h3>
    <p><strong>Email:</strong> {comment.email}</p>
    <p>{comment.body}</p>
  </div>
);

export default CommentCard;