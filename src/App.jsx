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
    <label htmlFor="InputWokrHour" className="form-label">근로시간</label>
    <input type="number"
    placeholder='근로 시간을 입력해주세요'
     className="form-control"
      id="InputWorkHour"
      value={workHour}
      onChange={(e)=>{
        (setWorkHour(e.target.value))
      }}/>
    
  </div>
  <div className="mb-3">
    <label htmlFor="HourlyRate"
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
  type="button"
   className="btn btn-primary"
  onClick={(e) => {
  let result = hourlyRate * workHour * 0.967;
  setWage(Math.round(result).toLocaleString("ko-KR"));
}} 
  >월급계산</button>
<br></br>
<br></br>
   <div className="form-text">소득세인 3.3%를 제외한 값으로 계산됩니다.</div>
</form>
    <br></br>
    <h4>이번 달 월급 {wage}원입니다.</h4>
    </div>
   </div> 
  )
}

export default App
