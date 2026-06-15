import { useState } from "react";
/*
   компонент, для сортировки таблицы
*/

const Sort = (props) => {	
			
        const fields = Object.keys(props.fullData[0]);

        const [firstField, setFirstField] = useState("Нет");
        const [secondField, setSecondField] = useState("Нет");
        const [thirdField, setThirdField] = useState("Нет");

        const makeOptions = (currentValue, otherValues) => {
        return fields
            .filter(field => !otherValues.includes(field))
            .map(field => <option key={field} value={field}>{field}</option>);
        };


        const handleSubmit = (event) => {
            event.preventDefault();

            console.log("sort data:", props.data);

            const sortFields = [
                { field: firstField, desc: event.target["fieldsFirstDesc"].checked },
                { field: secondField, desc: event.target["fieldsSecondDesc"].checked },
                { field: thirdField, desc: event.target["fieldsThirdDesc"].checked }
            ].filter(item => item.field !== "Нет");

            const arr = [...props.data].sort((a, b) => {
                for (const sortItem of sortFields) {
                    const field = sortItem.field;

                    let valueA = a[field];
                    let valueB = b[field];

                    if (typeof valueA === "number" && typeof valueB === "number") {
                        valueA = Number(valueA);
                        valueB = Number(valueB);
                    } else {
                        valueA = String(valueA).toLowerCase();
                        valueB = String(valueB).toLowerCase();
                    }

                    if (valueA > valueB) return sortItem.desc ? -1 : 1;
                    if (valueA < valueB) return sortItem.desc ? 1 : -1;
                }

                return 0;
            });

            props.sorting(arr);
        };

        const handleReset = () => {
            setFirstField("Нет");
            setSecondField("Нет");
            setThirdField("Нет");

            console.log("reset data:", props.data);

            props.sorting(props.oldData);
        };
    return (
    <form className="sort-form" onSubmit={handleSubmit}
    onReset={handleReset}>
        <h4>Сортировать по</h4>

        <p>
            <select id="fieldsFirst" name="fieldsFirst" value={firstField}
            onChange={(event) => {setFirstField(event.target.value); setSecondField("Нет"); setThirdField("Нет");}}
            >
            <option value="Нет">Нет</option>
            {makeOptions(firstField, [secondField, thirdField])}
            </select>

            по убыванию?
            <input type="checkbox" id="fieldsFirstDesc" name="fieldsFirstDesc" />
        </p>

        <p>
            <select id="fieldsSecond" name="fieldsSecond" value={secondField}
            disabled={firstField === "Нет"}
            onChange={(event) => {setSecondField(event.target.value); setThirdField("Нет");}}
            >
            <option value="Нет">Нет</option>
            {makeOptions(secondField, [firstField, thirdField])}
            </select>

            по убыванию?
            <input type="checkbox" id="fieldsSecondDesc" name="fieldsSecondDesc" disabled={firstField === "Нет"}/>
        </p>

        <p>
            <select id="fieldsThird" name="fieldsThird" value={thirdField}
            disabled={secondField === "Нет"}
            onChange={(event) => setThirdField(event.target.value)}
            >
            <option value="Нет">Нет</option>
            {makeOptions(thirdField, [firstField, secondField])}
            </select>

            по убыванию?
            <input type="checkbox" id="fieldsThirdDesc" name="fieldsThirdDesc" disabled={secondField === "Нет"}/>
        </p>

        <p className="sort-buttons">
            <input type="submit" value="Сортировать" />
            <input type="reset" value="Сбросить сортировку" />
        </p>
    </form> 
    )
}

export default Sort;