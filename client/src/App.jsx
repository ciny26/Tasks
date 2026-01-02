
import './App.css'
import { Form } from './Components/Form'
import { TaskProvider } from './Context/TaskProvider'
import { Result } from './Components/Result'
function App() {




  return (
    <TaskProvider>
      <Form/>
      <Result/>
    </TaskProvider>
  )
}

export default App
