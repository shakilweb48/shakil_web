{
    let a = 50*2;
    let b = 50;
    let result = a+b;
    document.getElementById('shakil').innerHTML=(result);
}

{
    let x = 50;
    let y = 2;
    x **=y;
    let result =x+y;
    document.getElementById('shakib').innerHTML=result;
}

{
    let x = 10;
    let y = 2;
    x**=y;
    let result = x+y;
    document.getElementById('shakib').innerHTML=result; 
}

{
    let x = 'my name is shakil';
    let result = x.toUpperCase();
    document.getElementById('demo').innerHTML=result;
}

{
    let text = 'bangladesh is my country';
    let result = text.toLowerCase();
    document.getElementById('sk').innerHTML=result;
}

{
    let ago = 18;
    let country = 'bangladesh';

    if (ago >= 18 && country == 'bangladesh') {
        document.getElementById('pk').innerHTML='you are eligible to vote in bangladesh';
    } else {
        document.getElementById('pk').innerHTML='you are not eligible to vote in bangladesh';
    }
}

{
    let ago = 18;
    let country = 'usa';
    let gender = 'male';
    let passport = 'yes';

    if (ago >= 18 && country == 'usa' && gender == 'male' && passport =='yes') {
        document.getElementById('mama').innerHTML='you are eligible to travel to usa';
    } else{
        document.getElementById('mama').innerHTML='you are not eligible to travel to usa';
    }
}