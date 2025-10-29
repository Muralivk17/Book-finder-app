import ReactDOM from 'react-dom/client';
import './index.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import App from './App.jsx'
import About from './Page/About/About.jsx'
import Home from './Page/Home/Home.jsx'
import BookDetails from './components/Bookdetails/BookDetails.jsx'
import BookList from './components/Booklist/BookList.jsx'
import { AppProvider } from './context.jsx'

const root=ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AppProvider>
    <BrowserRouter>
      <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='about' element={<About/>} />
          <Route path='book' element={<BookList/>} />
          <Route path='/book/:id' element={<BookDetails/>} />
      </Routes>
    </BrowserRouter>
  </AppProvider>
)
