const input = document.querySelector("#favchap");
const button = document.querySelector("button");
const list = document.querySelector("#list"); // Fill in the blank to reference the unordered list
let chaptersArray = getChapterList() || [];
button.addEventListener("click", function () {
    if (input.value.trim() !== '') {
        const li = document.createElement("li");
        const deleteButton = document.createElement("button");
        li.textContent = input.value;
        deleteButton.textContent = "❌";
        li.append(deleteButton);
        list.append(li);
        deleteButton.addEventListener('click', function () {
        list.removeChild(li);
        input.focus();
});
        input.value = '';
        input.focus();
     }
});

function displayList(item) {
    
}
