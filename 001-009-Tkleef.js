document.getElementById("z").style.color = "red" ;
console.log("%cElzero %cWeb %cSchool",
 "color:red; font-size: 40px;",
 "color:green; font-size:50px;",
 "color:white; font-size:40px; background-color:blue;");


 console.table(["Omar","Loai", "Muhammad"]);

 console.group("Groub1");
 console.log("Message1");
 console.log("Message2")

 console.group("Chield Group");
 console.log("Message1");
 console.log("Message2");

 console.group("Grand-Chield Group");
 console.log("Message1");
 console.log("Message2");
 console.groupEnd();
 console.groupEnd();
 console.groupEnd();

 console.group("Group2");
 console.log("Message1");
 console.log("Message2")
