let currentLoadedUsers = [];

function init() {
    const mainDiv = document.getElementById('main');

    const header = document.createElement('header');
    
    const menuItems = ['Рейтинг', 'Новини', 'Контакти', 'Про нас'];
    menuItems.forEach(item => {
        const btn = document.createElement('button');
        btn.innerText = item;
        btn.className = 'nav-btn';
        btn.onclick = () => {
            const contentHeader = document.querySelector('#content h2');
            if (contentHeader) contentHeader.innerText = item;
        };
        header.appendChild(btn);
    });

    const mainContainer = document.createElement('div');
    mainContainer.id = 'main-wrapper';

    const leftPanel = document.createElement('div');
    leftPanel.id = 'leftPanel';

    const content = document.createElement('div');
    content.id = 'content';
    const contentH2 = document.createElement('h2');
    contentH2.innerText = 'Рейтинг користувачів';
    content.appendChild(contentH2);

    const rightPanel = document.createElement('div');
    rightPanel.id = 'rightPanel';

    [leftPanel, content, rightPanel].forEach(panel => {
        const loader = document.createElement('div');
        loader.className = 'loader';
        panel.appendChild(loader);
    });

    mainContainer.append(leftPanel, content, rightPanel);

    const footer = document.createElement('footer');
    
    const activeUsersDiv = document.createElement('div');
    activeUsersDiv.innerHTML = `<strong>Активні користувачі:</strong> ${Math.floor(Math.random() * 100)}`;
    
    const newUsersDiv = document.createElement('div');
    const newUsers = getNewUsers(); 
    const nicknames = newUsers.map(u => u.lastname).join(', ');
    newUsersDiv.innerHTML = `<strong>Нові:</strong> ${nicknames}`;

    footer.append(activeUsersDiv, newUsersDiv);
    mainDiv.append(header, mainContainer, footer);

    setTimeout(() => {
        const loader = content.querySelector('.loader');
        if (loader) loader.remove();

        const noUsersMsg = document.createElement('p');
        noUsersMsg.innerText = 'Немає даних';
        noUsersMsg.id = 'msg-no-users';
        
        const getUsersBtn = document.createElement('button');
        getUsersBtn.innerText = 'Завантажити';
        getUsersBtn.style.padding = '10px';
        getUsersBtn.style.cursor = 'pointer';
        
        getUsersBtn.onclick = () => {
            noUsersMsg.innerText = 'Завантаження...';
            
            fetchUsers().then(users => {
                currentLoadedUsers = users;
                renderTable();
                noUsersMsg.remove();
                getUsersBtn.remove();
                updateScoreSum();
            });
        };

        content.append(noUsersMsg, getUsersBtn);
    }, 1000);

    setTimeout(() => {
        const loader = leftPanel.querySelector('.loader');
        if (loader) loader.remove();

        const searchInput = document.createElement('input');
        searchInput.placeholder = 'Пошук...';
        
        const searchBtn = document.createElement('button');
        searchBtn.innerText = 'Знайти';
        searchBtn.style.marginLeft = '5px';

        searchBtn.onclick = () => {
            const text = searchInput.value.toLowerCase();
            const rows = document.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                row.classList.remove('highlight');
                if (text && row.innerText.toLowerCase().includes(text)) {
                    row.classList.add('highlight');
                }
            });
        };

        leftPanel.append(searchInput, searchBtn);
    }, 1000);

    setTimeout(() => {
        const loader = rightPanel.querySelector('.loader');
        if (loader) loader.remove();

        const scoreDiv = document.createElement('div');
        scoreDiv.id = 'total-score';
        scoreDiv.innerHTML = '<strong>Загальний бал:</strong> 0';
        rightPanel.appendChild(scoreDiv);

        const editLabel = document.createElement('label');
        editLabel.style.display = 'block';
        editLabel.style.marginTop = '20px';
        
        const editCheckbox = document.createElement('input');
        editCheckbox.type = 'checkbox';
        editCheckbox.id = 'edit-mode';
        
        editCheckbox.onchange = () => {
            renderTable();
        };

        editLabel.append(editCheckbox, document.createTextNode(' Редагувати'));
        rightPanel.appendChild(editLabel);

    }, 1000);
}

function renderTable() {
    const contentDiv = document.getElementById('content');
    
    const oldTable = contentDiv.querySelector('table');
    if (oldTable) oldTable.remove();

    if (currentLoadedUsers.length === 0) return;

    const table = document.createElement('table');
    const thead = document.createElement('thead');
    const tbody = document.createElement('tbody');
    
    const headerRow = document.createElement('tr');
    
    const headers = ['Прізвище', 'Ім\'я', 'Бали'];
    
    const isEditMode = document.getElementById('edit-mode')?.checked;
    if (isEditMode) headers.push('Дія');

    headers.forEach((text, index) => {
        const th = document.createElement('th');
        th.innerText = text;
        
        if (index === 0) {
            th.onclick = () => {
                currentLoadedUsers.sort((a, b) => a.lastname.localeCompare(b.lastname));
                renderTable();
            };
            th.title = "Натисніть для сортування";
        }
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);

    currentLoadedUsers.forEach((user, index) => {
        const tr = document.createElement('tr');
        
        const tdLast = document.createElement('td');
        tdLast.innerText = user.lastname;
        
        const tdFirst = document.createElement('td');
        tdFirst.innerText = user.firstname;
        
        const tdScore = document.createElement('td');
        tdScore.innerText = user.score;

        tr.append(tdLast, tdFirst, tdScore);

        if (isEditMode) {
            const tdAction = document.createElement('td');
            const delBtn = document.createElement('button');
            delBtn.innerText = 'X';
            delBtn.className = 'delete-btn';
            
            delBtn.onclick = () => {
                currentLoadedUsers.splice(index, 1);
                renderTable();
                updateScoreSum();
            };
            
            tdAction.appendChild(delBtn);
            tr.appendChild(tdAction);
        }

        tbody.appendChild(tr);
    });

    table.append(thead, tbody);
    contentDiv.appendChild(table);
}

function updateScoreSum() {
    const scoreDiv = document.getElementById('total-score');
    if (scoreDiv) {
        const total = currentLoadedUsers.reduce((sum, user) => sum + user.score, 0);
        scoreDiv.innerHTML = `<strong>Загальний бал:</strong> ${total}`;
    }
}

window.onload = init;