import './AlunoCard.css'
type AlunoProps = {
  nome: string
  idade: number
  curso: string
}

function AlunoCard({ nome, idade, curso }: AlunoProps) {
  return (
    <div>
      <h3>{nome}</h3>
      <p>Idade: {idade}</p>
      <p>Curso: {curso}</p>
      <hr />
    </div>
  )
}

export default AlunoCard;

