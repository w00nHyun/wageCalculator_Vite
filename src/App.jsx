import { useState } from 'react'
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [hour,setHour]=useState(0);
  const [hourlyrate,setHourlyrate]=useState(0);
  let [wage,setWage]=useState(0);
  return (
   <div>
    <nav className="navbar bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">
    <h3>💸월급 계산기💸</h3>
    </a>
  </div>
</nav>
    <h4>일한 시간을 입력해주세요</h4>
    <input type="number"
     placeholder='한달 동안 일한 시간을 입력해주세요'
     value={hour} //일한 시간
     onChange={(e)=>{
      (setHour(e.target.value)) //입력한 값을 저장  
     }}></input>
    <h4>시급을 입력해주세요</h4>
    <input type="number"
     placeholder="시급을 입력해주세요"
     onChange={(e)=>(
      setHourlyrate(e.target.value)
     )}></input>
    <button onClick={
      ()=>{
        setWage(hourlyrate*hour*96.7/100)
      }
      }>계산 시작</button>
    <h4>이번 달 월급 {wage}원</h4>
   </div> 
  )
}

export default App
