
a = prompt("Are You Wearing Your ID");
if(a.toLowerCase() == "yes"){
    alert("Welcome to the event");
}
else{
    alert("Please show ID");
}



a=prompt("Are you a student? (yes/no)");
b=prompt("Are you a senior citizen? (yes/no)");
    if(a.toLowerCase()=="yes" || b.toLowerCase()=="yes"){
        alert("You get a discounted fare!");
    }
    else{
        alert("You pay the regular fare");
    }   



a =Number(prompt("Enter score (0-100"));
    if(a <0){
        alert("Invalid score");
    }
    else if(a <60){
        alert("review");
    }
    else if(a <75){
        alert("Passed");
    }
    else if(a <90){
        alert("Good job");
    }
    else if (a<= 100){
        alert("Ex.");
    }
    else{
        alert("invalid score")
    }


    a = prompt("A B or C");
    b=a.toLowerCase();
    switch(b){
        case a:
            alert("1gb,1d");
            break;
        case b:
             alert("5gb,7d");
            break;
        case c:
             alert("10gb,30d");
            break;
        default:
            alert("invalid");
            break;
    }

    var b =0;
    v = ["a","e","i","o","u"];
    a = prompt("Enter name");
    for(let y= 0; y<a.length;  y++){
        if(a[y]==v[0]||a[y]==v[1]||a[y]==v[2]||a[y]==v[3]||a[y]==v[4]){
            
            b++;
        }
    }
    if(b > 1){
    alert("Name has "+ b + " vowels ");
    }
    else if(b ==1){
    alert("Name has "+ b + " vowel ");
    }

    var b=0;
    a=prompt("Enter Username");
    for(var y =0; y<a.length;y++){
        if(a[y]===" "){
            b++;
        }
    }
    if(b>=1){
        alert("No spaces!");
    }
    else if(a.length<6){
        alert("Minimum 6");
    }
    else{
        alert("Valid user");
    }


    var y=0;
    var p = "Grade9JS";
    while(y <3){
        b = prompt("Enter pw");
        if(b === p){
            alert("Login Success");
            y=0
            break;
        }
        else if(b !== p){
            y++
            alert("Incorrect");
        }
       

    }   
     if(y==3){
            
            alert("Acc locked");
    }
