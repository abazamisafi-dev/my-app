
import { useState } from 'react';
import './App.css';
import Form from './components/Form';
import Navbar from './components/Navbar';
import Aler from './components/Aler';



function App() {
  const[mode, setMode]= useState('light');
  const[alert, setALert] = useState(null);

  const showAlert = (message, type)=>{
    setALert({
      msg:message,
      type:type
    },
 
    setTimeout(()=>{
      setALert(null);
    },2000
  ));
  }

  const toggleMode = ()=>{
    if (mode==='dark') {
      setMode('light');
      console.log(mode);
      document.body.style.backgroundColor = 'white';
      document.title = 'Light Mode is on';
    
      showAlert(' Light Mode is on','success');
     
    } else {
      setMode('dark');
      console.log(mode);
      document.body.style.backgroundColor = 'grey';
         
      showAlert(' Dark Mode is on', 'success');
      document.title = 'Dark Mode is on';
      
    }
    
  }
  return (
<>
<Navbar mode={mode}  toggleMode={toggleMode}/>
<Aler alert={alert}/>
<Form showAlert={showAlert} mode={mode}/>

</>
  );
}

export default App;
