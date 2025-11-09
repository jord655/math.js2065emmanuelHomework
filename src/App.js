import React  from "react";
import {add, sub, times , div} from "./math"

function App(){
    const number1=prompt("enter the first number: ")
    const number2=prompt("enter  the second number: ")

    return(
        <div>
            <h3>
                Okoye Chukwunedum Emmanuel	25/2065
            </h3>
            <p>add:{add(number1,number2)}</p>
              <p>subtraction:{sub(number1,number2)}</p>
                <p>times:{times(number1,number2)}</p>
                  <p>divison:{div(number1,number2)}</p>
        </div>
    )
 
}
export default App;