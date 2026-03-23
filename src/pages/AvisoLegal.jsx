import { Container } from 'react-bootstrap'

function AvisoLegal() {
  return (
    <Container>
      <div className="page-box">
        <h1 className="page-title">Aviso legal</h1>
        <p className="text-soft">
          Esta página contiene información legal y condiciones de uso del sitio.
        </p>
        <p className="text-soft">
          Más adelante podrás completar aquí el texto legal real de la aplicación,
          la política de privacidad y cualquier aviso requerido por tu entrega.
        </p>
      </div>
    </Container>
  )
}

export default AvisoLegal