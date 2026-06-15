import { useState } from "react";
import ChartDraw from './ChartDraw.js';
import * as d3 from "d3";

const Chart = (props) => {
    const [ox, setOx] = useState("Ценовая категория");
    const [oy, setOy] = useState([true, false, false])
    const [chartType, setChartType] = useState("dot");
    const handleSubmit = (event) => {  
        event.preventDefault();
        if (!event.target["oy"][0].checked && !event.target["oy"][1].checked && !event.target["oy"][2].checked) {
            alert("Выберите хотя бы одно значение по оси OY");
            setOy([false, false]); // очистить график
            return;
        } 

        setChartType(event.target["chartType"].value);
        setOx(event.target["ox"].value); 
		setOy([event.target["oy"][0].checked, event.target["oy"][1].checked,  event.target["oy"][2].checked] )		
	}

    const createArrGraph =(data, key)=>{   
        const groupObj = d3.group(data, d => d[key]);
        let arrGraph =[];
        for(let entry of groupObj) {
            let minMax = d3.extent(entry[1].map(d => d['Средняя цена гитары']));
            arrGraph.push({labelX: entry[0], values: [entry[1].length, minMax[0], minMax[1]]});
        }
        if (key === "Год основания") {
            arrGraph.sort((a, b) => Number(a.labelX) - Number(b.labelX));
        }

        return arrGraph;
    }
    return (
        <>
        <h4>Визуализация</h4>
        <form onSubmit={ handleSubmit}>
            <p> Значение по оси OX: </p>
            <div>
                <input type="radio" name="ox" value="Ценовая категория" defaultChecked={ ox === "Ценовая категория" }/>
                Ценовая категория
                <br/>		
                <input type="radio" name="ox" value="Музыкальный жанр" />
                Музыкальный жанр
                <br/>	
                <input type="radio" name="ox" value="Год основания" />
                Год основания
            </div>

            <p> Значение по оси OY </p>
            <div>
                <input type="checkbox" name="oy" defaultChecked={ oy[0] === true } />
                Количество брендов 
                <br/>
                <input  type="checkbox" name="oy" />
                Минимальная средняя цена гитары
                <br />
                <input type="checkbox" name="oy" />
                Максимальная средняя цена гитары
            </div>
            <p>Тип диаграммы:</p>
            <div>
                <select name="chartType">
                    <option value="dot">Точечная диаграмма</option>
                    <option value="histogram">Гистограмма</option>
                </select>
            </div>
            <p>  
                <button type="submit">Построить </button>
            </p>
        </form>   
        <ChartDraw data={ createArrGraph(props.data, ox) } oy={oy} chartType={chartType}/> 
        </>
        )
}

export default Chart;