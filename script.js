function addTodo(){
    let input = document.getElementById('todoInput')
    let task = input.value;

    if(task === ""){
        alert("")
        return
    }
    let li = document.createElement('li');
    li.textContent = task;

    let deleteBtn = document.createElement('button')
    deleteBtn.textContent = 'Ochirish';
    deleteBtn.onclick = function(){
        li.remove()
    }
    li.appendChild(deleteBtn)
    document.getElementById("todoList").appendChild(li)
    input.value  ="" ;
}

function  setLightMode() {
    document.body.classList.remove('dark');
    document.body.classList.add('light');    
}

function  setDarkMode() {
    document.body.classList.remove('light');
    document.body.classList.add('dark');
}

function getDetails(){
    alert('кнопка работает')
}

// function addTodo() {
//     let input = document.getElementById("todoInput");

//     if (input.value === "") {
//         alert("Vazifa kiriting");
//         return;
//     }

//     let li = document.createElement("li");
//     li.innerHTML = `${input.value} <button onclick="this.parentElement.remove()">O'chirish</button>`;

//     document.getElementById("todoList").appendChild(li);

//     input.value = "";

// }


    // function addTodo() {
    //     let task = document.getElementById("todoInput").value;

    //     if (task === "") {
    //         alert("Vazifa kiriting");
    //         return;
    //     }

    //     let li = document.createElement("li");
    //     li.textContent = task;

    //     document.getElementById("todoList").appendChild(li);
    // }


// const number = [15, 7, 22, 3, 10];
// const sortNumbers = number.sort((a,b) =>{
//     return a - b
// });
// console.log(sortNumbers)



// function messi(a, b) {
//     return a + b;
// }

// let result = messi(5, 3);

// console.log(result);


