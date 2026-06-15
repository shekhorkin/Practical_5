/*
   компонент, для фильтрации таблицы
*/

const Filter = (props) => {
    const handleSubmit= (event) => {        
        event.preventDefault();		

		// создаем словарь со значениями полей формы
		const filterField = {
      "Бренд": event.target["brand"].value.toLowerCase(),
      "Ценовая категория": event.target["priceCategory"].value.toLowerCase(),
      "Музыкальный жанр": event.target["genre"].value.toLowerCase(),
      "Штаб-квартира": event.target["headquarters"].value.toLowerCase(),
      "Год основания": [
        event.target["yearFrom"].value,
        event.target["yearTo"].value
      ],
      "Средняя цена гитары": [
        event.target["priceFrom"].value,
        event.target["priceTo"].value
      ]
    };
			
        //фильтруем данные по значениям всех полей формы
        let arr = props.fullData;
        for (const key in filterField) {
            if (Array.isArray(filterField[key])) {
                const min = filterField[key][0];
                const max = filterField[key][1];

                arr = arr.filter(item =>
                (min === "" || Number(item[key]) >= Number(min)) &&
                (max === "" || Number(item[key]) <= Number(max))
                );
            } else {
                arr = arr.filter(item =>
                item[key].toLowerCase().includes(filterField[key])
                );
            }
        }
                
        console.log("filtered arr:", arr);
        //передаем родительскому компоненту новое состояние - отфильтрованный массив
        props.filtering(arr);

	}

    return (
      <form 
      onSubmit={handleSubmit}
      onReset={() => props.filtering(props.fullData)}
      >
        <p>
          <label>Бренд:</label>
          <input name="brand" type="text" />
        </p>  
        <p>
          <label>Ценовая категория:</label>		
          <input name="priceCategory" type="text" />
        </p>
        <p>
          <label>Музыкальный жанр:</label>
          <input name="genre" type="text" />
        </p>  
        <p>
          <label>Штаб-квартира:</label>		
          <input name="headquarters" type="text" />
        </p>
        <p>
          <label>Год основания от:</label>
          <input name="yearFrom" type="number" />
          <span>до:</span>
          <input name="yearTo" type="number" />
        </p>

        <p>
          <label>Средняя цена гитары от:</label>
          <input name="priceFrom" type="number" />
          <span>до:</span>
          <input name="priceTo" type="number" />
        </p>
        <p>         
        
        <button type="submit">Фильтровать</button>   
		    <button type="reset">Очистить фильтр</button>
		    </p>  
      </form> 
    )
}

export default Filter;