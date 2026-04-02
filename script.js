let items = [];
const input = document.getElementById('itemInput');
const list = document.getElementById('itemList');

function render() {
    list.innerHTML = '';
    items.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item}</span>
            <div class="actions">
                <button class="btn-icon edit" onclick="editItem(${index})">
                    <i data-lucide="pencil"></i>
                </button>
                <button class="btn-icon delete" onclick="deleteItem(${index})">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;
        list.appendChild(li);
    });
    lucide.createIcons();
}

function addItem() {
    if (input.value.trim() !== '') {
        items.push(input.value);
        input.value = '';
        render();
    }
}

function deleteItem(index) {
    items.splice(index, 1);
    render();
}

function editItem(index) {
    const newValue = prompt("Editar item:", items[index]);
    if (newValue !== null && newValue.trim() !== "") {
        items[index] = newValue;
        render();
    }
}

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addItem();
});