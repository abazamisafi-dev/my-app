import React , {useState}  from 'react'

export default function Form(props) {

  const [text, setText] = useState("Enter your Text");

const handleUpText = ()=>{
// console.log("Upper");
let upperText = text.toUpperCase();
setText(upperText);
props.showAlert('The given text is Capitalized', 'success');
}
const handleLoText = ()=>{
// console.log("Lower");
let LowerText = text.toLowerCase();
setText(LowerText);
props.showAlert('The given text is Lower Case', 'success');

}

const handleCopyText = ()=>{
// console.log("Lower");
  const copyText = document.getElementById("textArea");
  copyText.select();
  navigator.clipboard.writeText(copyText.value);
  props.showAlert('The given text is copied', 'success');

}
const handleClearText = ()=>{
// console.log("Lower");
  setText(""); 
}
const onChangeText = (e)=>{
setText(e.target.value);
}
  return (
  <div className='container'>


<div className="mb-3 ">
  <label htmlFor="exampleFormControlTextarea1" className="form-label" >Enter Text</label>
  <textarea className={`form-control bg-${props.mode=='light'?'light':'primary'} `} value={text} onChange={onChangeText} id="textArea" rows="8"></textarea>
  <button className='btn btn-primary my-3' onClick={handleUpText} >Upper Case</button>
  <button className='btn btn-primary my-3 mx-2' onClick={handleLoText} >Lower Case</button>
  <button className='btn btn-primary my-3 mx-2' onClick={handleCopyText} >Copy Text</button>
  <button className='btn btn-primary my-3 mx-2' onClick={handleClearText} >Clear Text</button>
</div>
</div>
  )
}
