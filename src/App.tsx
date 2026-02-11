import './App.css'
import alunos from './assets/alunos.json'
import AlunoCard from './components/AlunoCard/AlunoCard'

function App() {

  return (
    <div>
      <h1>Lista de Alunos</h1>

      {alunos.map((aluno, index) => (
        <AlunoCard
          key={index}
          nome={aluno.nome}
          idade={aluno.idade}
          curso={aluno.curso}
        />
      ))}

    </div>
  )
}

export default App;
