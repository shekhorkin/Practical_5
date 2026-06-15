import * as d3 from "d3";
import { useEffect, useMemo, useRef, useState } from "react";

const ChartDraw = (props) => {
	const chartRef = useRef(null);
	
	const [width, setWidth] = useState(0);
	const [height, setHeight] = useState(0);

	// заносим в состояния ширину и высоту svg-элемента
	useEffect(() => {
        const svg = d3.select(chartRef.current);      
        setWidth(parseFloat(svg.style('width')));
		setHeight(parseFloat(svg.style('height')));
    }); 
	// задаем отступы в svg-элементе
	const  margin = {
		top:10, 
		bottom:60, 
		left:40, 
		right:10
	};
		
	// вычисляем ширину и высоту области для вывода графиков
    const boundsWidth = width -  margin.left - margin.right;
    const boundsHeight = height - margin.top - margin.bottom;

	const indexOY = [];

    let valuesForScale = [];

    if (props.oy[0]) {
        indexOY.push(0); // количество брендов
        valuesForScale.push(...props.data.map(d => d.values[0]));
    }

    if (props.oy[1]) {
        indexOY.push(1); // минимальная средняя цена
        valuesForScale.push(...props.data.map(d => d.values[1]));
    }

    if (props.oy[2]) {
        indexOY.push(2); // максимальная средняя цена
        valuesForScale.push(...props.data.map(d => d.values[2]));
    }

	let [min, max] = d3.extent(valuesForScale);
		
	// формируем шкалы для осей
    const scaleX = useMemo(() => {
        return d3
            .scaleBand()
            .domain(props.data.map(d => d.labelX))
            .range([0,boundsWidth])
    }, [props.data, boundsWidth]);
  
    const scaleY = useMemo(() => {
        return d3
            .scaleLinear()
            .domain([min * 0.85, max * 1.1 ])
            .range([boundsHeight, 0])
    }, [boundsHeight, min, max]);

	useEffect(() => {
        const svg = d3.select(chartRef.current);
        svg.selectAll("*").remove();
        
        // рисуем оси
        const xAxis = d3.axisBottom(scaleX);     
        svg .append("g")
            .attr("transform", `translate(${margin.left}, ${height - margin.bottom})`)
            .call(xAxis)
            .selectAll("text") 
            .style("text-anchor", "end")
            .attr("dx", "-.8em")
            .attr("dy", ".15em")
            .attr("transform", d => "rotate(-30)");

        const yAxis = d3.axisLeft(scaleY);
        svg .append("g")
            .attr("transform", `translate(${margin.left}, ${margin.top})`)
            .call(yAxis);

        if (!props.oy[0] && !props.oy[1]) {
            return;
        }
        
        indexOY.forEach((index) => {
            const color =
                index === 0 ? "green" :
                index === 1 ? "blue" :
                "red";

            if (props.chartType === "dot") {
            svg.selectAll(`.dot-${index}`)
                .data(props.data)
                .enter()
                .append("circle")
                .attr("class", `dot-${index}`)
                .attr("r", 5)
                .attr("cx", d => scaleX(d.labelX) + scaleX.bandwidth() / 2)
                .attr("cy", d => scaleY(d.values[index]))
                .attr("transform", `translate(${margin.left}, ${margin.top})`)
                .style("fill", color);
            }

            if (props.chartType === "histogram") {
                const barWidth = scaleX.bandwidth() / 4;

            svg.selectAll(`.bar-${index}`)
                .data(props.data)
                .enter()
                .append("rect")
                .attr("class", `bar-${index}`)
                .attr("x", d => scaleX(d.labelX) + scaleX.bandwidth() / 2 - barWidth * 1.5 + index * barWidth)
                .attr("y", d => scaleY(d.values[index]))
                .attr("width", barWidth)
                .attr("height", d => boundsHeight - scaleY(d.values[index]))
                .attr("transform", `translate(${margin.left}, ${margin.top})`)
                .style("fill", color);
            }
        });

    }, [scaleX, scaleY, props.data, props.oy]); 

    return (
      <svg ref={ chartRef }>  </svg>
	)
}

export default ChartDraw;