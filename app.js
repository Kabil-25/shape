const genButton = document.getElementById("gen-button");
const square = document.getElementById("square");
const circle = document.getElementById("circle");
const rectangle = document.getElementById("rectangle");
const no_shapes_input = document.getElementById("no-shapes");
const genDiv = document.getElementById("gen-shapes");
let num = 1;
genButton.onclick = () => {
    var no_shapes = Number(no_shapes_input.value);
    for(let i=0;i<no_shapes;i++){
        if (square.checked) {
        
            console.log('appendedl square');
            const node = document.createElement('div');
            node.className = "square";
            node.innerText=num++;
            genDiv.appendChild(node);
        
        } 
    if (circle.checked) {
      
            console.log('appended circle');
            const node = document.createElement('div');
            node.className = "circle";
            node.innerText=num++;
            genDiv.appendChild(node);
        }
     
    if (rectangle.checked) {
       
            console.log('appended rectangle');
            const node = document.createElement('div');
            node.className = "rectangle";
            node.innerText=num++;
            genDiv.appendChild(node);
       
        }
    }
 
}