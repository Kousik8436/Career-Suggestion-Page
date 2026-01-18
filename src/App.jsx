import { useState } from 'react'
import './App.css'
import InterestFrom from './components/InterestFrom'
import CareerList from './components/CareerList'
import CareerDetail from './components/CareerDetail';
import careersDate from './data/career.js';

function App() {

  const [interest, setInterest] = useState("");
  const [selectedCareer, setSelectedCareer] = useState(null);

  const careers = interest ? careersDate[interest] || [] : [];

  if(!interest) return <InterestFrom setInterest={setInterest}/>
  if(selectedCareer) return <CareerDetail career={selectedCareer} onBack={()=>setSelectedCareer(null)}/>

  return (
    <CareerList careers={careers} onSelectCareer={setSelectedCareer} onBack={()=>setInterest("")}/>
  )
}

export default App