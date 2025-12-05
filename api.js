const mockUsers = [
    { firstname: "Іван", lastname: "Петренко", score: 85 },
    { firstname: "Ольга", lastname: "Коваленко", score: 92 },
    { firstname: "Петро", lastname: "Бондар", score: 74 },
    { firstname: "Марія", lastname: "Шевченко", score: 88 },
    { firstname: "Дмитро", lastname: "Мельник", score: 65 },
    { firstname: "Анна", lastname: "Ткаченко", score: 95 },
    { firstname: "Сергій", lastname: "Кравчук", score: 70 },
    { firstname: "Юлія", lastname: "Бойко", score: 82 },
    { firstname: "Андрій", lastname: "Козак", score: 60 },
    { firstname: "Оксана", lastname: "Гаврилюк", score: 91 },
    { firstname: "Тарас", lastname: "Лисенко", score: 77 },
    { firstname: "Наталія", lastname: "Руденко", score: 89 },
    { firstname: "Богдан", lastname: "Савчук", score: 68 },
    { firstname: "Вікторія", lastname: "Мороз", score: 94 },
    { firstname: "Олег", lastname: "Поліщук", score: 72 },
    { firstname: "Ірина", lastname: "Гончар", score: 85 },
    { firstname: "Павло", lastname: "Олійник", score: 66 },
    { firstname: "Світлана", lastname: "Василенко", score: 90 },
    { firstname: "Микола", lastname: "Дудник", score: 79 },
    { firstname: "Катерина", lastname: "Павленко", score: 83 }
];

function fetchUsers() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const shuffled = [...mockUsers].sort(() => 0.5 - Math.random());
            const selected = shuffled.slice(0, 10);
            resolve(selected);
        }, 1000);
    });
}

function getNewUsers() {
    return mockUsers.slice(0, 5);
}