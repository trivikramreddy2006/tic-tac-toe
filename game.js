//restart button
var restart=document.querySelector("#start");

var squares=document.querySelectorAll("td");
var player="X";
var game=true;

function clearboard(){

    for(var i=0;i<squares.length;i++){
        squares[i].textContent=" ";
    }
    player="X";
    game=true;
}

var combinations=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];


restart.addEventListener('click',clearboard);

function changemarker(){
  if(!game||this.textContent!==" "){return;}
    this.textContent=player;
   
    if(game){
        player=player==="X"?"O":"X";
    }
    checkwinner();
}
function checkwinner(){
      for(var i=0;i<combinations.length;i++){
        var [a,b,c]=combinations[i];
        if(squares[a].textContent===squares[b].textContent&&squares[b].textContent===squares[c].textContent
            &&squares[a].textContent!==" "){
                    game=false;
                    alert("player"+squares[a].textContent+"wins!");
                   
            }
      }
      var allfilled=true;
      for(var j=0;j<squares.length;j++){
        if(squares[j].textContent===" "){
            allfilled=false;
            break;
        }
      }
      if(allfilled){
        game=false;
        alert("draw!");
      }
}


for(var i=0;i<squares.length;i++){
    squares[i].addEventListener("click",changemarker);
}
squares.forEach(function(squares){
    squares.addEventListener("mouseover",function(){
        if(this.textContent==="X"){
            squares.style.color="blue";
        }
        else{
        squares.style.backgroundColor="yellow";
        }
    });
});

squares.forEach(function(squares){
    squares.addEventListener("mouseout",function(){
        squares.style.backgroundColor="white";
        if(this.textContent==="X"){
            squares.style.color="black";
        }
    })
})