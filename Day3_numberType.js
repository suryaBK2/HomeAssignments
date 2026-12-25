//Learn to categorize a number as positive, negative, or zero using conditional statements in JavaScript.

function numberType(number)
{
    if(number > 0)
    {
        console.log("The given number is",number," greater than zero and positive number");
        
    }
    else if(number < 0)
    {
      console.log("The given number is",number," lesser than zero and negative number");
    }
    else
    {
        console.log("The given number is",number,"its neutral");
    }
}
numberType(25);
numberType(-45);
numberType(0);

