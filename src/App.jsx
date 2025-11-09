
import { useEffect, useState ,useRef } from 'react'
import './App.css'
import axios from "axios"
function App() {

const [values,setValues]=useState({
  login:'',
  password:''
});
const[articles,setArticles]=useState([])
const [error,setError]=useState(false)
const [loading,setLoading]=useState(false)
const handleChanged =(e)=>{
   e.preventDefault();
setValues({
  ...values,
  [e.target.name]:e.target.value
})
}

const handleSubmit=(e)=>{
e.preventDefault();
}
console.log("values:",values.login);
const word = values.login


const btnRef = useRef();
console.log("btnRef",btnRef);


useEffect(()=>{
  if (word==="") {
    return
  }
 setArticles([])
async function  getTask(word) {
  
  const data = await axios.get (`https://hn.algolia.com/api/v1/search?query=${word}`)
  console.log(data.data.hits);
  setArticles(data.data.hits)
}  
getTask()


},[word])


  return (
    <>
      <form >
        <input type="text" name='login' value={values.login} onChange={handleChanged}/>
        <input type="password" name='password'value={values.password} onChange={handleChanged}/>

        <button type="submit" onSubmit={handleSubmit} ref={btnRef}>
        Send
      </button>
      </form>
      
      {articles.length>0 && (
        <ul>
          {articles.map((article)=>(
            <li key={article.objectID}>
<h1>{article.title}</h1>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default App
