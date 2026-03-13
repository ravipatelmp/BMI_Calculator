const form = document.querySelector('form');

form.addEventListener('submit', function(e){
    e.preventDefault();

    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const results = document.querySelector('#results');

    if(height === '' || height <= 0 || isNaN(height)){
        results.innerHTML = `Please give a valid height. You entered ${height}`;
    }
    else if(weight === '' || weight <= 0 || isNaN(weight)){
        results.innerHTML = `Please give a valid weight. You entered ${weight}`;
    }
    else{

        let BMI = weight / ((height * height) / 10000);

        results.innerHTML = `Your BMI is ${BMI.toFixed(2)} <br>`;

        if(BMI < 18){
            results.innerHTML += `You are Underweight`;
        }
        else if(BMI > 25){
            results.innerHTML += `You are Overweight`;
        }
        else{
            results.innerHTML += `Your weight is Normal`;
        }
    }
});