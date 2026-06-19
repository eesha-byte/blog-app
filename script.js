const API = "http://localhost:5000/posts";

let posts = [];
let darkMode = false;

// Add Post
function addPost() {
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;
    const imageInput = document.getElementById("imageInput");

    if (!title || !content) {
        alert("Fill all fields");
        return;
    }

    let image = "";

    if (imageInput.files[0]) {
        image = URL.createObjectURL(imageInput.files[0]);
    }

    fetch(API + "/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            content,
            image,
            likes: 0
        })
    })
    .then(res => res.json())
    .then(() => {
        document.getElementById("title").value = "";
        document.getElementById("content").value = "";
        imageInput.value = "";

        loadPosts();
    });
}

// Load Posts
function loadPosts() {

    fetch(API + "/posts")
        .then(res => res.json())
        .then(data => {

            posts = data;

            displayPosts(posts);

        });

}

// Display Posts
function displayPosts(data) {

    let html = "";

    data.forEach((post, index) => {

        html += `
        <div class="post">

        <h2>${post.title}</h2>

        <p>${post.content}</p>

        ${post.image ? `<img src="${post.image}">` : ""}

        <div class="post-buttons">

        <button class="like-btn"
        onclick="likePost(${index})">

        ❤️ ${post.likes}

        </button>

        <button class="edit-btn"
        onclick="editPost(${index})">

        ✏️ Edit

        </button>

        <button class="delete-btn"
        onclick="deletePost(${index})">

        🗑 Delete

        </button>

        </div>

        </div>
        `;
    });

    document.getElementById("posts").innerHTML = html;
}

// Delete Post
function deletePost(index) {

    fetch(API + "/delete/" + index, {
        method: "DELETE"
    })
        .then(() => loadPosts());

}

// Edit Post
function editPost(index) {

    const newTitle = prompt(
        "New title",
        posts[index].title
    );

    const newContent = prompt(
        "New content",
        posts[index].content
    );

    fetch(API + "/edit/" + index, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title: newTitle,
            content: newContent,
            image: posts[index].image,
            likes: posts[index].likes
        })

    })
        .then(() => loadPosts());

}

// Like
function likePost(index) {

    posts[index].likes++;

    fetch(API + "/edit/" + index, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(posts[index])

    })
        .then(() => loadPosts());

}

// Search
document.getElementById("search")
.addEventListener("input", function () {

    const text =
        this.value.toLowerCase();

    const filtered =
        posts.filter(post =>
            post.title.toLowerCase().includes(text) ||
            post.content.toLowerCase().includes(text)
        );

    displayPosts(filtered);

});

// Dark Mode
document
.getElementById("themeToggle")
.addEventListener("click", () => {

    darkMode = !darkMode;

    document.body.classList.toggle("dark");

});

// Theme Selector
document
.getElementById("themeSelector")
.addEventListener("change", function () {

    document.body.className = "";

    document.body.classList.add(
        this.value
    );

});

// Default Theme
document.body.classList.add("purple");

// Add Button
document
.getElementById("addBtn")
.addEventListener("click", addPost);

// Initial Load
loadPosts();
