const addItemForm = document.getElementById("shopping_list_form");
const itemInput = document.getElementById("item-input");
const shoppingList = document.getElementById("shopping-list");
const totalItems = document.getElementById("total-count");
const completedItems = document.getElementById("completed-count");
const remainingItems = document.getElementById("remaining-count");
const deleteCompletedItemsBtn = document.getElementById("clear-completed");
console.log(deleteCompletedItemsBtn);
// get data from local storage
let cart = JSON.parse(localStorage.getItem('cart'));

window.addEventListener('load', () => {
    if (cart != null){
        let totalCounter = cart.length;
        let completedCounter = 0;
        for(let item of cart){
            if(item.isCompleted == true){
                completedCounter++;
            };
            createElements(item.itemName,item.isCompleted);
        };
        totalItems.textContent = totalCounter;
        completedItems.textContent = completedCounter;
        remainingItems.textContent = totalCounter - completedCounter;
    }else{
        cart = [];
        console.log(cart);
    }
});

addItemForm.addEventListener('submit', (event)=>{
    event.preventDefault();
    // check the item input is empty?
    if (itemInput.value == ""){
        alert("You should enter an item.");
    }else if(cart.find(item => item.itemName === itemInput.value)){
        alert("This Item is already exist in your list. Try another item to add.");
        itemInput.value = ""
    }else{
        // Create object
        const itemObject = {
            itemName: itemInput.value,
            isCompleted: false
        }
        cart.push(itemObject);
        // Add Item to local Storage
        localStorage.setItem('cart', JSON.stringify(cart));
        // Update Item Stats
        totalItems.textContent = parseInt(totalItems.textContent) + 1;
        remainingItems.textContent = parseInt(remainingItems.textContent) + 1;

        createElements(itemInput.value);
        
        // Clean the form
        itemInput.value = '';

    };
});

shoppingList.addEventListener('click', (event)=>{
    const li = event.target.parentElement.parentElement.parentElement;
    const itemName = li.querySelector('span').textContent;
    if(event.target.id === 'purchase-button' && event.target.disabled == false){
        // Update itemObject and update local storage
        const index = cart.findIndex(item => item.itemName === itemName);
        cart[index].isCompleted = true;
        localStorage.setItem('cart', JSON.stringify(cart));
        // Update Item Stats
        remainingItems.textContent = parseInt(remainingItems.textContent) - 1;
        completedItems.textContent = parseInt(completedItems.textContent) + 1;
        // Change the button style 
        event.target.textContent = "Purchased";
        event.target.classList.replace('btn-primary', 'btn-success');
        // Change the background of li
        li.classList.add('de-active');
        event.target.disabled = true;

    }else if(event.target.id === 'delete-button'){
        // Update Item Stats
        totalItems.textContent = parseInt(totalItems.textContent) - 1;
        const purchaseBtn = li.querySelector("#purchase-button");
        if (purchaseBtn.disabled == true){
            completedItems.textContent = parseInt(completedItems.textContent) - 1;
        }else{
            remainingItems.textContent = parseInt(remainingItems.textContent) - 1;
        };
        // delete from cart and update local storage
        const index = cart.findIndex(item => item.itemName === itemName);
        cart.splice(index,1);
        localStorage.setItem('cart', JSON.stringify(cart));
        // delete the li item
        li.remove();
    };
});

function createElements(itemName,isCompleted){
    // Create Elements to Add to shopping list
        const li = document.createElement('li');
        li.classList.add('list-group-item','border');
        // Create div for all items sections(text, delete btn and purchase btn)
        const containerDiv = document.createElement('div');
        containerDiv.classList.add('row','g-3');
        // create div for Item name
        const itemNameDiv = document.createElement('div');
        itemNameDiv.className = 'col';
        // create span for item name
        const textSpan = document.createElement('span');
        textSpan.textContent = itemName
        // create div for purchase button
        const purchaseBtnDiv = document.createElement('div');
        purchaseBtnDiv.className = 'col-auto';
        // Create purchase button for each item
        const purchaseBtn = document.createElement('button');
        purchaseBtn.textContent = "Purchase";
        purchaseBtn.classList.add('btn','btn-primary');
        purchaseBtn.setAttribute('type', 'button');
        purchaseBtn.id = "purchase-button";

        // create div for delete button
        const deleteBtnDiv = document.createElement('div');
        deleteBtnDiv.className = 'col-auto';

        // Create delete button for each item
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('btn','btn-danger');
        deleteBtn.id = "delete-button"

        // Check item is purchased or not and add the style
        if(isCompleted === true){
            purchaseBtn.disabled = true;
            purchaseBtn.textContent = "Purchased";
            purchaseBtn.classList.replace('btn-primary', 'btn-success');
            // Change the background of li
            li.classList.add('de-active');
        };

        // create grandchildren layer
        itemNameDiv.appendChild(textSpan);
        purchaseBtnDiv.appendChild(purchaseBtn);
        deleteBtnDiv.appendChild(deleteBtn);

        // create children layer
        containerDiv.appendChild(itemNameDiv);
        containerDiv.appendChild(purchaseBtnDiv);
        containerDiv.appendChild(deleteBtnDiv);

        // create parent layer
        li.appendChild(containerDiv);

        shoppingList.appendChild(li);
}

deleteCompletedItemsBtn.addEventListener('click', () => {
    for (let i=0 ; i < cart.length ; i++){
        if(cart[i].isCompleted === true){
            cart.splice(i,1);
        };
    };
    localStorage.setItem('cart', JSON.stringify(cart));
    location.reload();
});
