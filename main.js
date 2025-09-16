var RoomGameId = NaN;

var Youare;
var selectedsquare;
var selectorSymbol;
var turn = 0;
document.getElementById("create").addEventListener("click",()=>
{
RoomGameId = ""+Math.floor(Math.random()*10)+""+Math.floor(Math.random()*10)+""+Math.floor(Math.random()*10)+""+Math.floor(Math.random()*10)+""+Math.floor(Math.random()*10);
console.log(RoomGameId)
document.getElementById("code").innerHTML ="Room No.<br><b>"+RoomGameId+"</b>";
document.querySelector("popup").style = "opacity:0;pointer-events:none;"
Youare = "X"
})
document.getElementById("join").addEventListener("click",()=>
{
    document.getElementById("join").style = "opacity:0;pointer-events:none;";
     document.getElementById("create").style = "opacity:0;pointer-events:none;"
        document.getElementById("enter_code").style = "opacity:1;pointer-events:all;"
           document.getElementById("code_enter").style = "opacity:1;pointer-events:all;"
           Youare = "O"
        
})
document.getElementById("enter_code").addEventListener("click",()=>
{
    RoomGameId = document.getElementById("code_enter").value;
    document.getElementById("code").innerHTML ="Room No.<br><b>"+RoomGameId+"</b>";
document.querySelector("popup").style = "opacity:0;pointer-events:none;"
})
 

   
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
   import { getDatabase , set,get,ref} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-database.js";


  const firebaseConfig = {
    apiKey: "AIzaSyCS04VBSNicJJNjlySDSWM3nbqOoYW9EhU",
    authDomain: "tictactoe-c45b3.firebaseapp.com",
    projectId: "tictactoe-c45b3",
    storageBucket: "tictactoe-c45b3.firebasestorage.app",
    messagingSenderId: "407672164983",
    appId: "1:407672164983:web:0f210ef297137afd1f6c72"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);


  const db = getDatabase(app)

 function took(x)
 {
    if(Youare == "X")
    {
        if(turn == 0)
        {
            if(document.getElementById("s"+x).innerHTML == "")
            {
        document.getElementById("s"+x).innerHTML = "X"
         document.getElementById("s"+x).style.color = "red"
        turn = 1
        selectedsquare = "s"+x;
        selectorSymbol = "X"
        set(ref(db,"user/"+RoomGameId),{
    square: selectedsquare,
    selector: selectorSymbol,
    id: RoomGameId
    })}
        }
        
    }else
    {
        if(turn == 1)
        {
             if(document.getElementById("s"+x).innerHTML == "")
            {
           document.getElementById("s"+x).innerHTML = "O"
               document.getElementById("s"+x).style.color = "blue"
           turn = 0
             selectedsquare = "s"+x;
        selectorSymbol = "O"
        set(ref(db,"user/"+RoomGameId),{
    square: selectedsquare,
    selector: selectorSymbol,
       id: RoomGameId
        })
    }
    }
 }
}
var square1 = document.getElementById("s1").innerText
var square2 = document.getElementById("s2").innerHTML
var square3 = document.getElementById("s3").innerHTML
var square4 = document.getElementById("s4").innerHTML
var square5 = document.getElementById("s5").innerHTML
var square6 = document.getElementById("s6").innerHTML
var square7 = document.getElementById("s7").innerHTML
var square8 = document.getElementById("s8").innerHTML
var square9 = document.getElementById("s9").innerHTML
 square1 = document.getElementById("s1");
square2 = document.getElementById("s2");
square3 = document.getElementById("s3");
square4 = document.getElementById("s4");
square5 = document.getElementById("s5");
square6 = document.getElementById("s6");
square7 = document.getElementById("s7");
square8 = document.getElementById("s8");
square9 = document.getElementById("s9");

function win()
{
    square1 = document.getElementById("s1");
square2 = document.getElementById("s2");
square3 = document.getElementById("s3");
square4 = document.getElementById("s4");
square5 = document.getElementById("s5");
square6 = document.getElementById("s6");
square7 = document.getElementById("s7");
square8 = document.getElementById("s8");
square9 = document.getElementById("s9");
["X","O"].forEach(element => {
 
    if(square1.innerHTML == element&&square2.innerHTML == element &&square3.innerHTML == element)
    {
         alert(element+" Wins")
        ;
        square1.innerHTML = ""
         square2.innerHTML ="";
         square3.innerHTML ="";
         square4.innerHTML ="";
         square5.innerHTML ="";
         square6.innerHTML ="";
         square7.innerHTML ="";
         square8.innerHTML ="";
         square9.innerHTML ="";
    }
     if(square1.innerHTML == element&&square5.innerHTML == element &&square9.innerHTML == element)
    {
         alert(element+" Wins")
        ;
        square1.innerHTML = ""
         square2.innerHTML ="";
         square3.innerHTML ="";
         square4.innerHTML ="";
         square5.innerHTML ="";
         square6.innerHTML ="";
         square7.innerHTML ="";
         square8.innerHTML ="";
         square9.innerHTML ="";
    }
     if(square1.innerHTML == element&&square4.innerHTML == element &&square7.innerHTML == element)
    {
         alert(element+" Wins")
        ;
        square1.innerHTML = ""
         square2.innerHTML ="";
         square3.innerHTML ="";
         square4.innerHTML ="";
         square5.innerHTML ="";
         square6.innerHTML ="";
         square7.innerHTML ="";
         square8.innerHTML ="";
         square9.innerHTML ="";
    }
     if(square9.innerHTML == element&&square6.innerHTML == element &&square3.innerHTML == element)
    {
         alert(element+" Wins")
        ;
        square1.innerHTML = ""
         square2.innerHTML ="";
         square3.innerHTML ="";
         square4.innerHTML ="";
         square5.innerHTML ="";
         square6.innerHTML ="";
         square7.innerHTML ="";
         square8.innerHTML ="";
         square9.innerHTML ="";
    }
     if(square3.innerHTML == element&&square5.innerHTML == element &&square7.innerHTML == element)
    {
         alert(element+" Wins")
        ;
        square1.innerHTML = ""
         square2.innerHTML ="";
         square3.innerHTML ="";
         square4.innerHTML ="";
         square5.innerHTML ="";
         square6.innerHTML ="";
         square7.innerHTML ="";
         square8.innerHTML ="";
         square9.innerHTML ="";
    }
     if(square9.innerHTML == element&&square8.innerHTML == element &&square7.innerHTML == element)
    {
         alert(element+" Wins")
        ;
        square1.innerHTML = ""
         square2.innerHTML ="";
         square3.innerHTML ="";
         square4.innerHTML ="";
         square5.innerHTML ="";
         square6.innerHTML ="";
         square7.innerHTML ="";
         square8.innerHTML ="";
         square9.innerHTML ="";
    }
 
});
}
setInterval(() => {
    if(square9.innerHTML !== "" &&square8.innerHTML !== "" && square7.innerHTML !== "" && square6.innerHTML !== ""&&square5.innerHTML !== "" &&square4.innerHTML !== "" && square3.innerHTML !== ""&&square2.innerHTML !== "" &&square1.innerHTML !== "")
    {
        alert("draw")
         square1.innerHTML = ""
         square2.innerHTML ="";
         square3.innerHTML ="";
         square4.innerHTML ="";
         square5.innerHTML ="";
         square6.innerHTML ="";
         square7.innerHTML ="";
         square8.innerHTML ="";
         square9.innerHTML ="";
    }
    if(Youare == "X" && turn == 1 || Youare == "O" && turn == 0 )
    {
       const userRef = ref(db,"user/")
       get(userRef).then((snapshot)=>{

        snapshot.forEach(element => {
            if(element.val().id == ""+RoomGameId+"")
            {
                if(turn == 1 && element.val().selector == "O")
                {
                document.getElementById(""+element.val().square+"").innerHTML = "O"
                turn = 0
                  document.getElementById(""+element.val().square+"").style.color = "blue"
                }else if(turn == 0 && element.val().selector == "X")
                {
                      document.getElementById(""+element.val().square+"").innerHTML = "X"
                        document.getElementById(""+element.val().square+"").style.color = "red"
                turn = 1
                }
            }
        });
       })
    }
    win()
}, 1000);
 
 
window.took = took;

  