import './CSS/App.css';
import guitars from './data.js';
import Table from './components/Table.js';
import Chart from './components/Chart.js';
import { useState } from "react";

function App() {
  const [dataTable, setDataTable] = useState(guitars);

  return (
    <div className="App">
        <Chart data={ dataTable } />
       <Table data={ guitars } dataTable={dataTable} setDataTable={setDataTable} amountRows="15" numPage="1"/>
    </div>

  );
}

export default App;