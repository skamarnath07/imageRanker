const img1 = document.getElementById("image-1");
const img2 = document.getElementById("image-2");

// Store votes for 26 images
let arr = new Array(26).fill(0);

let r1, r2;

function start() {

    r1 = Math.floor(Math.random() * 26) + 1;
    r2 = Math.floor(Math.random() * 26) + 1;

    // Make sure images are different
    while (r1 === r2) {
        r2 = Math.floor(Math.random() * 26) + 1;
    }

    img1.src = `images/${r1}.png`;
    img2.src = `images/${r2}.png`;
}

// Image 1 clicked
img1.addEventListener("click", function() {

    arr[r1 - 1]++;

    ranklist(arr);

    start();
});

// Image 2 clicked
img2.addEventListener("click", function() {

    arr[r2 - 1]++;

    ranklist(arr);

    start();
});


function ranklist(arr) {

let sorted = arr
    .map((count, index) => ({
        image: index + 1,
        votes: count
    }))
    .filter(item => item.votes > 0)
    .sort((a, b) => b.votes - a.votes)
    

    const div = document.getElementById("show");

    div.style.display = "block";
    div.innerHTML = "";

    sorted.forEach((item, index) => {

        div.innerHTML += `
            <div class="rank-item">
                <h3>Rank ${index + 1}</h3>
                <img src="images/${item.image}.png" width="100">
                <p>Votes: ${item.votes}</p>
            </div>
        `;
    });
}

start();