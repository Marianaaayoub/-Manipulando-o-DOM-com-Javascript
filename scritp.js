//1- Ao pressionar as teclas r, g ou b, mude o fundo para vermelho, verde ou azul. 
document.addEventListener("keydown", function(e){
    let tecla = e.key.toLowerCase();                    //3- Permita que o usuário pressione R, G, B maiúsculos também.
    if(tecla === "r"){
        document.body.style.backgroundColor = "red"
         console.log("vermelho #FF0000")                        //2-  Mostre no console qual tecla foi pressionada e mude a cor se for r, g ou b.  
          document.getElementById("corTexto").innerHTML = "vermelho";

        } else if (tecla === "g"){
         document.body.style.backgroundColor = "green"
          console.log("verde #008000")    
         document.getElementById("corTexto").innerHTML = "verde";
           

        //5 - Adicione y - amarelo e p - roxo    
          } else if (tecla === "y"){
         document.body.style.backgroundColor = "yellow"
          console.log("amarelo #FFFF00")
         document.getElementById("corTexto").innerHTML = "amarelo";

          } else if (tecla === "p"){
         document.body.style.backgroundColor = "purple"
          console.log("roxo #A020F0")  
        document.getElementById("corTexto").innerHTML = "roxo";
                               
 
        //6 - Pressione x para remover a cor aplicada
         } else if (tecla === "x"){
         document.body.style.backgroundColor = "white"
        console.log("remoção")  
        
    //7 - Refatore o código usando um objeto que guarda teclas e cores
       let cores = {
    vermelho: "#FF0000",
    azul:"#0000FF",
    verde:"#008000",
    amarelo:"#FFFF00",
    roxo:"#A020F0",
    preto: "#000000",
    branco:"#FFFFFF"
}

let teclas = {
    r: e.key === "r",
    g: e.key === "g",
    b: e.key === "b",
    R: e.key === "R",
    G: e.key === "G",
    B: e.key === "B",
    y: e.key === "y",
    p: e.key === "p",
}


document.addEventListener("keydown", function(e){
    if (e.key === "r" || e.key === "R"){
        document.body.style.backgroundColor = "vermelho"
    } else if(e.key === "g" || e.key === "G"){
        document.body.style.backgroundColor = "verde"
    } else if(e.key === "b" || e.key === "B"){
        document.body.style.backgroundColor = "azul"
    } else if(e.key === "y"){
        document.body.style.backgroundColor = "amarelo"
    } else if(e.key === "p"){
        document.body.style.backgroundColor = "roxo"
    }
})
                              
//---------------------------------------------fim da 6  ------------------------------------------------------

        //10 - Pressione n para modo escuro e d para modo claro
           } else if (tecla === "n"){
         document.body.style.backgroundColor = "black"
          console.log("modo noturno ativado")  
            
        } else if (tecla === "d"){
         document.body.style.backgroundColor = "white"
          console.log(" mode diurno ativado")  
//------------------------------------------------fim da 10-----------------------------------------------------
                                                
        } else{
         document.body.style.backgroundColor = "blue"
          console.log("azul #0000FF")  //2-  Mostre no console qual tecla foi pressionada e mude a cor se for r, g ou b.  
            document.getElementById("corTexto").innerHTML = "azul ";
    }
})

