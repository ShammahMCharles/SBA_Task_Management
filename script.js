const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("tasklist");
const everyTask = [];

addTaskButton.addEventListener("click", () => {
    const inputValue = taskInput.value.trim();

    if (inputValue ===''){
        alert("Please enter a task!")
        return;
    } else
        everyTask.push(inputValue);
    
        const listItem = document.createElement('li');
        listItem.innerText = inputValue;
        // taskList.appendChild(listItem);

       
        const removeBtn = document.createElement('button');
        removeBtn.classList.add('item-btn', 'remove-btn');
        removeBtn.innerText = 'Remove';

        removeBtn.addEventListener('click', () => {
            listItem.remove();
        });

        const statusSelect = document.createElement("select");

        const inProgress = document.createElement("option");
        inProgress.value = "In Progress";
        inProgress.textContent = "In Progress";

        const completed = document.createElement("option");
        completed.value = "Completed";
        completed.textContent = "Completed";




        statusSelect.appendChild(inProgress);
        statusSelect.appendChild(completed);

        listItem.appendChild(statusSelect);
        listItem.appendChild ( removeBtn); //add button to <li>
        taskList.appendChild(listItem); //add <li> to the list
        inputValue.value ='';
});

statusSelect.addEventListener("change", () => {
    if (statusSelect.value === "Completed"){
        listItem.style.textDecoration = 'line-through';
    }
});
