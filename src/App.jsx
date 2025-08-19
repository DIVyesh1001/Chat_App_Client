import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Join from './assets/componets/Join/Join'
import Chat from './assets/componets/Chat/Chat'


function App() {


  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' Component={Join}/>
      <Route path='/chat' Component={Chat}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
