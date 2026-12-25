//Learn if-else and switch case

function launchBrowser(browserName)
{
 if(browserName==="chrome")
 {
   console.log("The browser is: " , browserName);
   
 }  
 else{
    console.log("The browser is not chrome");
 }
}


function runTests(testType)
{
 switch(testType)
 {
    case "smoke": 
       console.log("This is a smoke test");
       break

    case "sanity":
       console.log("This is a sanity test");
       break
    case "regression":
       console.log("This is a Regression test");
       break
    default:  
       console.log("This is a default test - smoke test");  
       break
 }
}


launchBrowser("chrome")
launchBrowser("Firefox")
runTests("smoke")
runTests("sanity")
runTests()
runTests("regression")