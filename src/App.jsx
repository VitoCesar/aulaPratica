import { useState } from 'react'
import './App.css'

function App() {
  // desestruturando o estado para tarefas, input, descrição, etc.
  // em roxo estão os nomes das variáveis de estado, 
  // e em verde as funções para atualizar essas variáveis
  const [tasks, setTasks] = useState([])  // tasks: array de tarefas, cada tarefa tem 
  // id, texto, descrição e status (feito ou não) 
  const [input, setInput] = useState('') // input: texto do campo de nova tarefa
  const [showDescription, setShowDescription] = useState(false) // showDescription: 
  // controla se o modal de descrição está visível
  const [description, setDescription] = useState('') // description: texto da descrição 
  // da nova tarefa
  const [editingId, setEditingId] = useState(null) // editingId: id da tarefa que 
  // está sendo editada (null se nenhuma)
  const [editText, setEditText] = useState('') // editText: texto do campo de 
  // edição de tarefa
  const [editDescription, setEditDescription] = useState('') // editDescription: texto do campo de edição de descrição

  // função para adicionar tarefa: verifica se o input não está vazio, e se estiver, 
  // mostra o modal de descrição
  function addTask() {
    const text = input.trim() // remove espaços extras do início e fim
    if (!text) return // se o texto estiver vazio, não faz nada
    setShowDescription(true)
  }

  // função para confirmar adição de tarefa: cria a nova tarefa com id único, 
  // texto, descrição e status inicial (não feita), e limpa os campos
  function confirmAddTask() {
    const text = input.trim()
    if (!text) return 
    setTasks([...tasks, { id: Date.now(), text, description, done: false }]) // adiciona a nova tarefa ao array de tarefas 
    // ... é o operador de espalhamento que mantém as tarefas antigas e adiciona a nova
    setInput('') // limpa o campo de input
    setDescription('') // limpa o campo de descrição
    setShowDescription(false) // esconde o modal de descrição
  }

  // função para cancelar adição de tarefa: esconde o modal e limpa os campos
  function cancelAddTask() {
    setShowDescription(false) // esconde o modal de descrição
    setDescription('') // limpa o campo de descrição
  }

  // função para lidar com a tecla Enter: chama addTask quando a tecla Enter é pressionada
  function handleKeyDown(e) { 
    if (e.key === 'Enter') addTask()
  }

  // função para alternar o status de uma tarefa: inverte o valor de done da tarefa com o id correspondente
  function toggleTask(id) { 
    setTasks(tasks.map(t => // percorre as tarefas e verifica se o id é o da tarefa clicada
      t.id === id ? { ...t, done: !t.done } : t // se for a tarefa clicada, inverte o status, caso contrário mantém a mesma
    ))
  }

  // função para deletar uma tarefa: remove a tarefa com o id correspondente do array de tarefas
  function deleteTask(id) {
    setTasks(tasks.filter(t => t.id !== id)) // filtra as tarefas e mantém apenas as que não têm o id da tarefa a ser deletada
  }

  // função para iniciar a edição de uma tarefa: define o id da tarefa a ser editada 
  // e preenche os campos de edição com o texto e descrição atuais
  function startEditTask(task) {
    setEditingId(task.id) // define o id da tarefa que está sendo editada
    setEditText(task.text) // preenche o campo de edição de texto com o texto atual da tarefa
    setEditDescription(task.description) // preenche o campo de edição de descrição com a descrição atual da tarefa
  }

  // função para confirmar a edição de uma tarefa: atualiza a tarefa com o id correspondente 
  // com o novo texto e descrição, e limpa os campos de edição
  function confirmEditTask() {
    const text = editText.trim()
    if (!text) return
    setTasks(tasks.map(t => // percorre as tarefas e verifica se o id é o da tarefa sendo editada
      t.id === editingId ? { ...t, text, description: editDescription } : t // se for a tarefa sendo editada, atualiza o texto e descrição, caso contrário mantém a mesma
    ))
    setEditingId(null) // limpa o id da tarefa sendo editada, indicando que não estamos mais editando
    setEditText('') // limpa o campo de edição de texto
    setEditDescription('') // limpa o campo de edição de descrição
  }

  // função para cancelar a edição de uma tarefa: 
  // limpa o id da tarefa sendo editada e os campos de edição
  function cancelEditTask() {
    setEditingId(null) // limpa o id da tarefa sendo editada, indicando que não estamos mais editando
    setEditText('') // limpa o campo de edição de texto
    setEditDescription('') // limpa o campo de edição de descrição
  }

  // JSX para renderizar a interface do aplicativo
  return (
    <div className="container">
      <h1>Lista de Tarefas</h1>

      <div className="input-row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Nova tarefa..."
        />
        <button onClick={addTask}>Adicionar</button>
      </div>

      {/* Condicional para mostrar o modal de descrição quando showDescription for true */}
      {showDescription && ( 
        <div className="description-modal">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Descrição (opcional)..."
            className="description-input"
            autoFocus
          />
          <div className="modal-buttons">
            <button className="confirm-btn" onClick={confirmAddTask}>Confirmar</button>
            <button className="cancel-btn" onClick={cancelAddTask}>Cancelar</button>
          </div>
        </div>
      )}

      {/* Condicional para mostrar o modal de edição quando editingId for diferente de null */}
      {editingId && (
        <div className="description-modal">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            placeholder="Editar tarefa..."
            className="description-input"
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Descrição (opcional)..."
            className="description-input"
          />
          <div className="modal-buttons">
            <button className="confirm-btn" onClick={confirmEditTask}>Confirmar</button>
            <button className="cancel-btn" onClick={cancelEditTask}>Cancelar</button>
          </div>
        </div>
      )}

      {/* Lista de tarefas: percorre o array de tarefas e renderiza cada tarefa como um item da lista */}
      {/*task.map(t => ...): percorre cada tarefa t no array de tarefas e retorna um elemento JSX para cada uma*/}
      {/*li key={task.id}: cada item da lista precisa de uma chave única, usamos o id da tarefa para isso*/}
      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className={"task-item" + (task.done ? " done" : "")}> 
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            <div className="task-content">
              <span className="task-text">{task.text}</span>
              {task.description && (
                <span className="task-description">{task.description}</span>
              )}
            </div>
            <button className="edit-btn" onClick={() => startEditTask(task)}>
              Editar
            </button>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && (
        <p className="empty">Nenhuma tarefa ainda. Adicione uma acima!</p>
      )}
    </div>
  )
}

export default App
