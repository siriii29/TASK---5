// --- Admin Login Check ---
if (window.location.pathname.includes("admin.html") && !localStorage.getItem("adminLoggedIn")) {
  window.location.href = "login.html";
}

// --- Blog Posts Data ---
let blogPosts = [
  {
    title: "Welcome to My Personal Blog",
    content: "This blog is built completely from scratch using HTML, CSS, JavaScript, and localStorage — no frameworks, no databases! 🎯 I created this platform to share everything I learn on my tech journey — from coding tutorials, student productivity hacks, and web development tips to the latest trends in Artificial Intelligence. Whether you're a fellow student, a tech enthusiast, or someone curious about building from scratch, you're in the right place. 🌱 Stay tuned for updates every week as we explore how to build smarter, stay productive, and grow together in this fast-moving digital world! 🚀💡",
    category: "General",
    image: "assets/blog.png"
  },
  {
    title: "Top 5 VS Code Extensions You Need in 2025",
    content: `Boost your productivity with these top Visual Studio Code extensions. From debugging to styling, these tools will transform your workflow:

1️⃣ **Prettier** – Automatically formats your code to look clean and consistent. Supports many languages and integrates smoothly.

2️⃣ **Live Server** – Launch a development server with live reload support for static & dynamic pages. Perfect for HTML/CSS/JS projects.

3️⃣ **GitLens** – Provides Git superpowers right inside VS Code. View commit history, author insights, and inline blame annotations.

4️⃣ **ESLint** – Helps you write clean, bug-free JavaScript by catching syntax and style issues in real-time.

5️⃣ **Tabnine** – AI-powered code completion that speeds up your coding by predicting and suggesting code snippets based on context.

💡 Whether you're a student, developer, or tech enthusiast, these extensions will help you code faster, cleaner, and smarter in 2025!`,
    category: "Development",
    image: "assets/blog2.jpg"
  },
  {
    title: "Why You Should Learn JavaScript in College",
    content: "JavaScript is the backbone of modern web development — and learning it early can give college students a major head start. From building dynamic websites to exploring app development, JavaScript opens countless doors in the tech world. 🚀 It's beginner-friendly, works across all modern browsers, and is essential for frameworks like React, Node.js, and Vue. Whether you're aiming for internships, freelance projects, or full-stack development, mastering JavaScript can supercharge your resume and real-world skills. Start now and build while you learn! 💻📚",
    category: "Student Life",
    image: "assets/blog3.jpg"
  },
  {
    title: "Internship Experience at Vault of Codes",
    content: "I recently completed a Web Development Internship with Vault of Codes, and it was an exciting journey of learning and growth! 💼 During the internship, I worked on real-world projects, improved my front-end skills using HTML, CSS, and JavaScript, and even explored version control with Git and GitHub. I also gained insights into responsive design, deployment, and writing clean, maintainable code. The experience boosted my confidence and strengthened my portfolio. If you're a student looking to get hands-on experience, I highly recommend applying! It's a great stepping stone to a tech career. 🌟",
    category: "Internship",
    image: "assets/blog4.jpg"
  },
  {
    title: "Building a Portfolio Website from Scratch",
    content: "I built my own portfolio website completely from scratch to showcase my projects, skills, and experiences — and you can too! 🌐 Using just HTML, CSS, and JavaScript, I created a responsive and professional-looking site that highlights who I am as a developer. I also added sections like 'About Me', 'Projects', 'Contact', and even a downloadable resume. 💼 Whether you're a student or a freelancer, having a personal portfolio gives you a major edge. It's your digital identity and proof of your skills. Start small, stay consistent, and make it uniquely yours! ✨",
    category: "Web Design",
    image: "assets/blog5.jpg"
  },
  {
    title: "Top 3 AI Tools for Students in 2025",
    content: "AI is transforming education like never before, making learning smarter and more personalized. 📚 Here are my top 3 AI tools every student should try in 2025: \n\n1️⃣ **Notion AI** – An all-in-one smart workspace that helps you take notes, summarize lessons, generate content, and manage tasks effortlessly.\n\n2️⃣ **GrammarlyGO** – More than just grammar correction, it helps you rewrite sentences, brainstorm ideas, and write faster with AI assistance.\n\n3️⃣ **ChatGPT** – Your personal tutor, idea generator, and coding assistant. Great for solving doubts, writing essays, and exploring new topics with ease.\n\nThese tools save time, boost productivity, and make learning more engaging. Start using them to stay ahead in your academic journey! 🤖✨",
    category: "AI",
    image: "assets/blog6.jpg"
  },
  {
    title: "A Beginner’s Guide to Git & GitHub",
    content: "Version control is essential for any developer, and Git is the most powerful tool for the job. 🚀 With Git, you can track code changes, experiment safely, and collaborate with others. GitHub is a cloud platform that hosts your repositories and makes teamwork simple. In this guide, you'll learn how to initialize a repo, make commits, create branches, and push your code to GitHub. Whether you're a student or a budding developer, mastering Git & GitHub early will give you a massive advantage in projects, internships, and real-world development. 💡",
    category: "Tools",
    image: "assets/blog7.jpg"
  },
  {
    title: "How to Add Dark Mode to Your Website",
    content: "Dark mode is not only trendy but also improves readability and user experience, especially at night. 🌙 In this post, you'll learn how to add a dark/light mode toggle using just HTML, CSS, and JavaScript. We'll create a button that switches themes, update styles dynamically, and even store the user's preference using localStorage so it stays consistent on future visits. Whether you're building a blog or portfolio site, this is a perfect feature to enhance your UI and show off your front-end skills. Try it out — your eyes will thank you! 👨‍💻🌓",
    category: "JavaScript",
    image: "assets/blog8.jpg"
  },
  {
    title: "5 Best Practices for Writing Clean Code",
    content: "Clean code is readable, maintainable, and beautiful — and it reflects the professionalism of a developer. 🧼 Whether you're working solo or on a team, writing clean code makes debugging easier and saves time in the long run. Here are 5 golden rules to follow: \n\n1️⃣ Use meaningful variable and function names  \n2️⃣ Keep functions short and focused  \n3️⃣ Avoid deep nesting and write simple logic  \n4️⃣ Add comments where necessary, not everywhere  \n5️⃣ Follow consistent formatting and indentation  \n\nPracticing these habits will make you a better coder and your projects more scalable and collaborative. Start writing clean — your future self will thank you! ✅",
    category: "Development",
    image: "assets/blog9.jpg"
  },
  {
    title: "Exploring Hyderabad: My Favorite Places",
    content: "From centuries-old monuments to buzzing tech hubs and delicious street food, Hyderabad is a city that blends history with modern life. 🕌🍲 In this post, I share some of my favorite places to visit: \n\n1️⃣ **Charminar** – An iconic symbol of Hyderabad with bustling bazaars all around.  \n2️⃣ **Hussain Sagar Lake** – A serene spot to relax with a giant Buddha statue in the center.  \n3️⃣ **Ramoji Film City** – One of the world’s largest film studios and a fun day-trip destination.  \n4️⃣ **Golkonda Fort** – A historic fort with stunning views and echo-point acoustics.  \n5️⃣ **Laad Bazaar & Street Food** – Perfect for bangles, local crafts, and trying Irani chai or biryani.\n\nWhether you're a local or a visitor, Hyderabad never runs out of experiences. ✨",
    category: "Travel",
    image: "assets/blog10.jpg"
  },
  {
    title: "My Breast Cancer Detection AI Project",
    content: "Early detection can save lives — and that’s what inspired me to build an AI model for breast cancer classification. 🧠💡 Using a hybrid **CNN-RNN architecture**, I trained the model on mammogram image data to identify and classify different stages of breast cancer. The CNN layers extract spatial features from images, while the RNN captures sequential patterns for better diagnostic accuracy. I also implemented data augmentation, model evaluation metrics like precision and recall, and used Python with TensorFlow for development. This project taught me the power of AI in healthcare and how tech can truly make a difference. 💻🩺",
    category: "AI",
    image: "assets/blog11.jpg"
  },
  {
    title: "Final Year Project Ideas for BTech Students",
    content: "Struggling with a project idea? You're not alone — choosing the right final year project can shape your portfolio and career direction. 🎓💡 Here are some top project ideas for BTech students across trending tech domains:\n\n1️⃣ **AI/ML**: Breast cancer detection, fake news classifier, AI resume screener  \n2️⃣ **IoT**: Smart irrigation system, home automation using sensors, real-time air quality monitor  \n3️⃣ **Web Development**: E-commerce website for local stores, college management system, personal finance tracker  \n4️⃣ **Cybersecurity**: Secure file sharing system, phishing website detector  \n5️⃣ **Blockchain**: Voting system, land registry management, supply chain tracking\n\nChoose a project that aligns with your interests, available tools, and learning goals — and make sure to document it well. It’s not just a grade — it’s your launchpad! 🚀",
    category: "College",
    image: "assets/blog12.jpg"
  }
];
// --- Initialize blog posts from localStorage ---
if (!localStorage.getItem("blogPosts")) {
  localStorage.setItem("blogPosts", JSON.stringify(blogPosts));
} else {
  blogPosts = JSON.parse(localStorage.getItem("blogPosts"));
}

// --- Shared Elements ---
const blogList = document.getElementById("blogList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// --- Display Blog Cards ---
function displayBlogs(posts) {
  if (!blogList) return;
  blogList.innerHTML = "";

  posts.forEach(post => {
    const card = document.createElement("div");
    card.className = "blog-card";

    const shortContent = post.content.length > 100
      ? post.content.slice(0, 100) + "..."
      : post.content;

    card.innerHTML = `
      ${post.image ? `<img src="${post.image}" class="thumbnail" alt="${post.title}" />` : ""}
      <h3>${post.title}</h3>
      <p><strong>Category:</strong> ${post.category}</p>
      <p>${shortContent}</p>
      <button onclick="alert('${post.content.replace(/'/g, "\\'")}')">Read More</button>
    `;

    blogList.appendChild(card);
  });
}

// --- Populate Filter Dropdown ---
function populateCategories() {
  if (!categoryFilter) return;
  const categories = ["all", ...new Set(blogPosts.map(p => p.category))];
  categoryFilter.innerHTML = categories.map(cat => `<option value="${cat}">${cat}</option>`).join("");
}

// --- Search & Filter Logic ---
function filterAndSearch() {
  const keyword = searchInput?.value?.toLowerCase() || "";
  const category = categoryFilter?.value || "all";

  let filtered = blogPosts.filter(post =>
    post.title.toLowerCase().includes(keyword) ||
    post.content.toLowerCase().includes(keyword)
  );

  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  displayBlogs(filtered);
}

// --- Event Listeners ---
searchInput?.addEventListener("input", filterAndSearch);
categoryFilter?.addEventListener("change", filterAndSearch);

// --- Initial Render ---
populateCategories();
displayBlogs(blogPosts);

// ========================
// === Admin Panel Code ===
// ========================

const adminPostList = document.getElementById("adminPostList");
const titleInput = document.getElementById("titleInput");
const contentInput = document.getElementById("contentInput");
const categoryInput = document.getElementById("categoryInput");
const imageInput = document.getElementById("imageInput");
let editingIndex = null;

function savePost() {
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();
  const category = categoryInput.value.trim();
  const image = imageInput.value.trim();

  if (!title || !content || !category) {
    alert("Please fill in all fields.");
    return;
  }

  const newPost = { title, content, category, image };

  if (editingIndex === null) {
    blogPosts.unshift(newPost);
  } else {
    blogPosts[editingIndex] = newPost;
    editingIndex = null;
    document.getElementById("formTitle").innerText = "Add New Blog Post";
  }

  localStorage.setItem("blogPosts", JSON.stringify(blogPosts));
  resetForm();
  renderAdminPosts();
  displayBlogs(blogPosts);
  populateCategories();
}

function renderAdminPosts() {
  if (!adminPostList) return;
  adminPostList.innerHTML = "";

  blogPosts.forEach((post, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${post.title} [${post.category}]</span>
      <div>
        <button onclick="editPost(${index})">✏️ Edit</button>
        <button onclick="deletePost(${index})">🗑️ Delete</button>
      </div>
    `;
    adminPostList.appendChild(li);
  });
}

function editPost(index) {
  const post = blogPosts[index];
  titleInput.value = post.title;
  contentInput.value = post.content;
  categoryInput.value = post.category;
  imageInput.value = post.image || "";

  editingIndex = index;
  document.getElementById("formTitle").innerText = "Edit Blog Post";
}

function deletePost(index) {
  if (!confirm("Are you sure you want to delete this post?")) return;
  blogPosts.splice(index, 1);
  localStorage.setItem("blogPosts", JSON.stringify(blogPosts));
  renderAdminPosts();
  displayBlogs(blogPosts);
}

function resetForm() {
  titleInput.value = "";
  contentInput.value = "";
  categoryInput.value = "";
  imageInput.value = "";
}

function logout() {
  localStorage.removeItem("adminLoggedIn");
  window.location.href = "login.html";
}

renderAdminPosts();
