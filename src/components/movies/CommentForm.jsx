import { useState } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { useAuth } from '../../store/AuthContext'
import { addComment } from '../../services/commentsService'

function CommentForm({ movieId, parentId = null, onCommentAdded, onCancelReply }) {
  const { user, isAuthenticated } = useAuth()

  const [text, setText] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    setErrorMessage('')
    setSuccessMessage('')

    if (!isAuthenticated || !user?.uid) {
      setErrorMessage('Debes iniciar sesión para comentar.')
      return
    }

    if (!text.trim()) {
      setErrorMessage('El comentario no puede estar vacío.')
      return
    }

    try {
      setIsSubmitting(true)

      await addComment(movieId, {
        uid: user.uid,
        userName: user.displayName || user.email,
        text: text.trim(),
        createdAt: Date.now(),
        parentId,
      })

      setText('')
      setSuccessMessage('Comentario guardado correctamente.')

      if (onCommentAdded) {
        onCommentAdded()
      }
    } catch (error) {
      setErrorMessage('No se pudo guardar el comentario.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mt-3">
      {errorMessage && <Alert variant="warning">{errorMessage}</Alert>}
      {successMessage && <Alert variant="success">{successMessage}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>
            {parentId ? 'Escribe una respuesta' : 'Escribe un comentario'}
          </Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={parentId ? 'Responder comentario...' : 'Escribe tu comentario...'}
          />
        </Form.Group>

        <div className="d-flex gap-2">
          <Button
            type="submit"
            variant="danger"
            className="netflix-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Guardando...' : parentId ? 'Responder' : 'Comentar'}
          </Button>

          {parentId && onCancelReply && (
            <Button
              type="button"
              variant="outline-light"
              onClick={onCancelReply}
            >
              Cancelar
            </Button>
          )}
        </div>
      </Form>
    </div>
  )
}

export default CommentForm