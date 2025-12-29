import { useState } from 'react'
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [workHour,setWorkHour]=useState();
  const [hourlyRate,setHourlyRate]=useState();
  let [wage,setWage]=useState();
  return (
   <div>
    <nav className="navbar bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">
    <h3>💸월급 계산기💸</h3>
    </a>
  </div>
</nav>
    <div>
      <form>
  <div className="mb-3">
    <label for="InputWokrHour" className="form-label">근로시간</label>
    <input type="number"
    placeholder='근로 시간을 입력해주세요'
     className="form-control"
      id="InputWorkHour"
      value={workHour}
      onChange={(e)=>{
        (setWorkHour(e.target.value))
      }}/>
    <div className="form-text">소득세인 3.3%를 제외한 값으로 계산됩니다.</div>
  </div>
  <div className="mb-3">
    <label for="HourlyRate"
     className="form-label">시급</label>
    <input type="number"
     className="form-control"
     placeholder='시급을 입력해주세요'
      id="HourlyRate"
      value={hourlyRate}
      onChange={(e)=>{
        setHourlyRate(e.target.value)
      }}/>
  </div>
  
  <button
   className="btn btn-primary"
   onClick={(e)=>{
      setWage(hourlyRate*workHour*96.7/100)
   }}>월급계산</button>
</form>
    <br></br>
    <h4>이번 달 월급 {wage}원입니다.</h4>
    </div>
   </div> 
  )
}

export default App
