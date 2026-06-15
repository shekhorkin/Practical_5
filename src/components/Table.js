import TableHead from './TableHead.js';
import TableBody from './TableBody.js';
import Filter from './Filter.js';
import Sort from './Sort.js';
import { useState } from "react";

/*
   компонент, выводящий на страницу таблицу с пагинацией
   пропсы:
      data - данные для таблицы в виде массива объектов
*/

const Table = (props) => {
	
    const dataTable = props.dataTable;
    const setDataTable = props.setDataTable;

    const numPage = props.numPage || "-1";
    let pages;

    const [activePage, setActivePage] = useState(numPage);

    const [oldData, setOldData] = useState(props.data);
    const updateDataTable = (value) =>{setDataTable(value); setOldData(value);};

    const sortDataTable = (value) => {setDataTable(value);};

    if (numPage !== "-1"){

        const changeActive = (event) => {
            setActivePage(event.target.innerHTML);
        };
        //количество страниц разбиения таблицы
        const n = Math.ceil(dataTable.length / props.amountRows); 
        
        // массив с номерами страниц
        const arr = Array.from({ length: n }, (v, i) => i + 1);
        
        //формируем совокупность span с номерами страниц
        pages = arr.map((item, index) =>  
            <span key={ index } className = {
                (index + 1 == activePage)? "selection" : "none"}
                onMouseEnter={(event) => event.target.style.color = "red"}
                onMouseLeave={(event) => event.target.style.color = "black"}
                onClick={ changeActive }> 
                { item } 
            </span>
        );
    }

    return( 
      <>
        <h4>Фильтры</h4>
        <Filter filtering={ updateDataTable } data={ dataTable } fullData={ props.data }/>


        <Sort oldData={oldData} data={dataTable} fullData={props.data} sorting={sortDataTable}/>
        
        <table>
            <TableHead head={ Object.keys(props.data[0]) } />
            <TableBody body={ dataTable } amountRows={ props.amountRows } numPage={ activePage }/>
        </table>

	    <div className="pagination">
          {pages}
        </div>
	  </>   
    )   
}

export default Table;