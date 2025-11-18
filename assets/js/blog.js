


// async function getData() {
//     root.innerHTML = "<div>Veriler yükleniyor...</div>";

//     const response = await fetch("https://jsonplaceholder.typicode.com/posts");

//     if (response.ok) {
//         const responseData = await response.json();
//         const firstEight = responseData.slice(0, 8);

//         const images = [
//             "assets/img/quote1.jpg",
//             "assets/img/quote2.jpg",
//             "assets/img/quote3.jpg",
//             "assets/img/quote4.jpg",
//             "assets/img/quote5.jpg",
//             "assets/img/quote6.jpg",
//             "assets/img/quote7.jpg",
//             "assets/img/quote8.jpg"
//         ];

//         root.innerHTML = firstEight
//             .map((item, index) => `
//                 <div class="container quote${item.id}">
//                     <img class="quoteImg" src="${images[index]}" alt="image">
//                     <h3>${item.title}</h3>
//                     <p>${item.body}</p>

//                     <button class="likeBtn" data-id="${item.id}">❤️ Like me</button>
//                     <span class="likeCount" id="like-${item.id}">Like: 0</span>
//                     <span class="likeDate" id="like-${item.id}">Sept 25</span>
//                 </div>
//             `)
//             .join("");

       
//         document.querySelectorAll(".likeBtn").forEach(btn => {
//             btn.addEventListener("click", () => {
//                 const id = btn.getAttribute("data-id");
//                 const countSpan = document.getElementById(`like-${id}`);
//                 let count = parseInt(countSpan.textContent);
//                 countSpan.textContent = count + 1;
//             });
//         });

//     } else {
//         root.innerHTML = "Veriler yüklenirken bir hata oluştu.";
//     }
// }

// getData();


async function getData() {
    root.innerHTML = "<div>Veriler yükleniyor...</div>";

    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (response.ok) {
        const responseData = await response.json();
        const firstEight = responseData.slice(0, 8);

        const images = [
            "assets/img/quote1.jpg",
            "assets/img/quote2.jpg",
            "assets/img/quote3.jpg",
            "assets/img/quote4.jpg",
            "assets/img/quote5.jpg",
            "assets/img/quote6.jpg",
            "assets/img/quote7.jpg",
            "assets/img/quote8.jpg"
        ];

        root.innerHTML = firstEight.map((item, index) => `
            <div class="container quote${item.id}">
                <img class="quoteImg" src="${images[index]}" alt="image">
                
                <div class="textArea">
                    <h3>${item.title}</h3>
                    <p>${item.body}</p>

                    <button class="likeBtn" data-id="${item.id}">❤️ Like me</button>
                    <span class="likeCount" id="like-${item.id}">Like: 0</span>
                    <span class="likeDate">Sept 25</span>
                </div>
            </div>
        `).join("");

        document.querySelectorAll(".likeBtn").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = btn.getAttribute("data-id");
                const countSpan = document.getElementById(`like-${id}`);
                let count = parseInt(countSpan.textContent.split(":")[1]);
                countSpan.textContent = `Like: ${count + 1}`;
            });
        });

    } else {
        root.innerHTML = "Veriler yüklenirken bir hata oluştu.";
    }
}

getData();
