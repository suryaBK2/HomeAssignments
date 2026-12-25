//Learn var vs let vs const and understand variable scoping -- home assignment

/* When we use var as the datatype, var is function scope so it is hoisted and declared inside the function (eg:var browserversion;) but not intialized so its holds value undefined
    and the if block becomes false and will not be executed and it print the value as undefined 
    when we use let as the datatype, inside the function the variable browserVersion holds the global value as chrome so the if block becames true and executed 
    inside the block it holds the local value and outside it holds the global value */

const browserVersion="Chrome"; 

function getBrowserVersion()
{

    if(browserVersion==="Chrome")  // statement becames false if the datatype is var and true if its let
    {
      // var browserVersion = "firefox";  
       let browserVersion = "IE"; 
       console.log("Variable value inside the block: ",browserVersion); // o/p - prints IE, if the datatype is let
    }
    console.log("Variable value outside the block but inside the function: ",browserVersion); 
    // o/p - if the variable is var (undefined) / if the variable is let (chrome)
    
}

getBrowserVersion();
