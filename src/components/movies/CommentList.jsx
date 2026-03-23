import { useMemo, useState } from 'react'
import { Alert, Button } from 'react-bootstrap'
import { useAuth } from '../../store/AuthContext'
import CommentForm from './CommentForm'

function CommentItem({ comment, replies, movieId, onCommentAdded }) {
  const { isAuthenticated } = useAuth()
  const [showReplyForm, setShowReplyForm] = useState(false)

  return (
    <div className="mb-4">
      <div className="page-box">
        <p className="mb-2">
          <strong>{comment.userName}</strong>
        </p>

        <p className="text-soft mb-2">{comment.text}</p>

        <p className="text-soft small mb-3">
          {new Date(comment.createdAt).toLocaleString()}
        </p>

        {isAuthenticated && (
          <Button
            variant="outline-light"
            size="sm"
            onClick={() => setShowReplyForm((prev) => !prev)}
          >
            {showReplyForm ? 'Ocultar respuesta' : 'Responder'}
          </Button>
        )}

        {showReplyForm && (
          <CommentForm
            movieId={movieId}
            parentId={comment.id}
            onCommentAdded={() => {
              setShowReplyForm(false)
              onCommentAdded()
            }}
            onCancelReply={() => setShowReplyForm(false)}
          />
        )}
      </div>

      {replies.length > 0 && (
        <div className="ms-4 mt-3">
          {replies.map((reply) => (
            <div key={reply.id} className="page-box mb-3">
              <p className="mb-2">
                <strong>{reply.userName}</strong>
              </p>

              <p className="text-soft mb-2">{reply.text}</p>

              <p className="text-soft small mb-0">
                {new Date(reply.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function CommentList({ movieId, comments, onCommentAdded }) {
  const topLevelComments = useMemo(
    () => comments.filter((comment) => !comment.parentId),
    [comments]
  )

  const repliesByParent = useMemo(() => {
    const map = {}

    comments
      .filter((comment) => comment.parentId)
      .forEach((comment) => {
        if (!map[comment.parentId]) {
          map[comment.parentId] = []
        }

        map[comment.parentId].push(comment)
      })

    return map
  }, [comments])

  if (!comments.length) {
    return <Alert variant="secondary">Todavía no hay comentarios para esta película.</Alert>
  }

  return (
    <div className="mt-4">
      {topLevelComments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          replies={repliesByParent[comment.id] || []}
          movieId={movieId}
          onCommentAdded={onCommentAdded}
        />
      ))}
    </div>
  )
}

export default CommentList