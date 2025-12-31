// ===== GLOBAL STYLES =====
document.body.style.margin = "0";
document.body.style.fontFamily = "Segoe UI, Arial, sans-serif";
document.body.style.background = "#f4f6fb";
document.body.style.color = "#333";

// ===== HEADER =====
const header = document.createElement("header");
header.style.background = "linear-gradient(135deg, #4b5bdc, #6a11cb)";
header.style.color = "white";
header.style.padding = "18px";
header.style.position = "relative";
header.style.fontSize = "24px";
header.style.textAlign = "center";
header.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
header.textContent = "My JavaScript Website";
document.body.appendChild(header);

// ===== HAMBURGER =====
const menuBtn = document.createElement("div");
menuBtn.textContent = "☰";
menuBtn.style.position = "absolute";
menuBtn.style.left = "20px";
menuBtn.style.top = "18px";
menuBtn.style.fontSize = "28px";
menuBtn.style.cursor = "pointer";
menuBtn.style.userSelect = "none";
menuBtn.style.transition = "0.3s";
menuBtn.onmouseenter = () => menuBtn.style.transform = "scale(1.1)";
menuBtn.onmouseleave = () => menuBtn.style.transform = "scale(1)";
header.appendChild(menuBtn);

// ===== DESKTOP NAV =====
const desktopNav = document.createElement("nav");
desktopNav.style.display = "flex";
desktopNav.style.justifyContent = "center";
desktopNav.style.gap = "40px";
desktopNav.style.padding = "15px";
desktopNav.style.fontWeight = "600";
desktopNav.style.background = "#fff";
desktopNav.style.boxShadow = "0 2px 6px rgba(0,0,0,0.08)";
document.body.appendChild(desktopNav);

// ===== SIDE NAV =====
const sideNav = document.createElement("div");
sideNav.style.position = "fixed";
sideNav.style.top = "0";
sideNav.style.left = "-240px";
sideNav.style.width = "240px";
sideNav.style.height = "100vh";
sideNav.style.background = "linear-gradient(180deg, #111, #222)";
sideNav.style.boxShadow = "4px 0 20px rgba(0,0,0,0.4)";
sideNav.style.display = "flex";
sideNav.style.flexDirection = "column";
sideNav.style.paddingTop = "70px";
sideNav.style.transition = "0.35s ease";
sideNav.style.zIndex = "100";
document.body.appendChild(sideNav);

// ===== MAIN AREA =====
const main = document.createElement("main");
main.style.padding = "40px";
main.style.animation = "fadeIn 0.4s ease";
document.body.appendChild(main);

// ===== CHAPTER BOX STYLE FUNCTION =====
function styleChapterBoxes() {
  document.querySelectorAll(".chapterBox").forEach(box => {
    box.style.border = "none";
    box.style.borderRadius = "14px";
    box.style.background = "white";
    box.style.boxShadow = "0 10px 25px rgba(0,0,0,0.1)";
    box.style.transition = "0.3s";
    box.style.color = "#333";
    box.style.padding = "25px";
    box.style.width = "200px";
    box.style.textAlign = "center";
    box.style.fontWeight = "bold";
    box.style.cursor = "pointer";

    box.onmouseenter = () => {
      box.style.transform = "translateY(-6px)";
      box.style.boxShadow = "0 18px 35px rgba(0,0,0,0.2)";
    };
    box.onmouseleave = () => {
      box.style.transform = "translateY(0)";
      box.style.boxShadow = "0 10px 25px rgba(0,0,0,0.1)";
    };
  });
}

// ===== CODE BOX FUNCTION =====
function codeBox(title, code, id) {
  if (!window.originalCode) window.originalCode = {};
  if (!window.originalCode[id]) {
    window.originalCode[id] = code.trim();
  }

  return `
    <div style="
      border:2px solid #4b5bdc;
      padding:15px;
      margin-bottom:20px;
      background:#f9f9f9;
      border-radius:10px;
    ">
      <h3 style="margin-top:0;color:#4b5bdc;">${title}</h3>
      <textarea
        id="${id}"
        style="
          width:100%;
          height:120px;
          background:#1e1e1e;
          color:#0f0;
          padding:10px;
          font-family:monospace;
          border-radius:8px;
          box-shadow: inset 0 0 10px rgba(0,0,0,0.4);
        "
      >${code.trim()}</textarea>

      <div style="margin-top:10px;">
        <button style="
          padding: 8px 16px;
          border: none;
          border-radius: 6px;
          background: #4b5bdc;
          color:white;
          cursor:pointer;
          margin-right:10px;
        " onclick="runCode('${id}')">Run</button>

        <button style="
          padding: 8px 16px;
          border: none;
          border-radius: 6px;
          background: #f44336;
          color:white;
          cursor:pointer;
        " onclick="resetCode('${id}')">Reset</button>
      </div>

      <div
        id="out_${id}"
        style="
          margin-top:10px;
          padding:10px;
          background:#eee;
          min-height:30px;
          font-family:monospace;
          border-radius:6px;
        "
      ></div>
    </div>
  `;
}

// ===== RUN / RESET CODE FUNCTIONS =====
function runCode(id) {
  const output = document.getElementById("out_" + id);
  output.innerHTML = "";

  resetDOMPlayground();

  const oldLog = console.log;
  console.log = function (...args) {
    output.innerHTML += args.join(" ") + "<br>";
    oldLog.apply(console, args);
  };

  try {
    eval(document.getElementById(id).value);
  } catch (e) {
    output.innerHTML = "Error: " + e.message;
  }

  console.log = oldLog;
}

function resetCode(id) {
  const textarea = document.getElementById(id);
  if (textarea && window.originalCode[id]) {
    textarea.value = window.originalCode[id];
  }
  runCode(id);
}

// ===== RESET DOM PLAYGROUND =====
function resetDOMPlayground() {
  const box = document.getElementById("domPlayground");
  if (!box) return;

  box.innerHTML = `
    <button id="btn">Click Me</button><br><br>
    <input id="textInput" placeholder="Type something"><br><br>
    <div id="buttonsBox" style="margin-top:10px">
      <button>Button 1</button>
      <button>Button 2</button>
      <button>Button 3</button>
    </div>
  `;
}

// ===== STUDENT DATA =====
window.student = {};
function resetStudent() {
  student = {
    name: "Yahye",
    age: 20,
    major: "Computer Science"
  };
}

// ===== PAGE FUNCTIONS =====
function showHome() {
  main.innerHTML = `
    <h2 style="text-align:center">Welcome to my Home Page</h2>
    <p style="text-align:center">Guudmarka Mashruuca:
Mashruucan waa website isdhexgal ah oo lagu sameeyay JavaScript, kaasoo loogu talagalay in lagu baro fikradaha aasaasiga ah ee horumarinta webka. Waxay leedahay sidebar navigation iyo desktop navigation oo firfircoon, chapter boxes qurux badan, iyo meel lagu tijaabiyo koodhka si toos ah (live code playground). Isticmaalayaashu waxay sahmin karaan Chapter 7 (JavaScript Objects), Chapter 8 (DOM Manipulation), iyo Chapter 9 (Events & Validation) oo leh koodh la tafatiri karo oo la ordi karo. Waxa kale oo jira qaybta About Me oo leh macluumaadka shakhsiga iyo links, iyo Contact Us form oo leh validation. Mashruucu wuxuu muujinayaa naqshad u hoggaansan casriga, UI soo jiidasho leh, iyo xirfadaha koodh qorista ee la taaban karo.</p>
<div style="
      width:260px;
      margin:20px auto;
      border:1px solid #a428d5ff;
      padding:15px;
      border-radius:10px;
      background:white;
    ">
      <ol>
        <li>HTML Basics</li>
        <li>CSS Styling</li>
        <li>JavaScript Logic</li>
      </ol>
    </div>
  `;
}

function showService() {
  main.innerHTML = `
    <h2 style="text-align:center">Our Services</h2>
    <p style="text-align:center">Choose a chapter below to continue learning</p>
    <div style="display:flex;gap:20px;justify-content:center;margin-top:30px;flex-wrap:wrap;">
      <div class="chapterBox" onclick="showChapter7()">Chapter 7<br><small>JavaScript Objects</small></div>
      <div class="chapterBox" onclick="showChapter8()">Chapter 8<br><small>Methods & Loops</small></div>
      <div class="chapterBox" onclick="showChapter9()">Chapter 9<br><small>Events & Validation</small></div>
    </div>
    <div id="chapterContent" style="margin-top:30px"></div>
  `;
  styleChapterBoxes();
}

function showChapter7() {
  const container = document.getElementById("chapterContent");
  container.innerHTML = `
    <h2>Chapter 7 – JavaScript Objects</h2>
    ${codeBox("Object Literal", `
student = { name: "Ali", age: 20, major: "Computer Science" };
console.log(student);
`, "c7_1")}
    ${codeBox("Object.keys()", `
Object.keys(student).forEach(key => console.log(key));
`, "c7_2")}
    ${codeBox("JSON", `
let json = JSON.stringify(student);
console.log(json);
console.log(JSON.parse(json));
`, "c7_3")}
  `;
}

function showChapter8() {
  const container = document.getElementById("chapterContent");
  container.innerHTML = `
    <h2>Chapter 8 – DOM Manipulation</h2>
    ${codeBox("getElementById", `
let el = document.getElementById("demo");
console.log(el.innerText);
`, "c8_1")}
    ${codeBox("Change Style", `
let el = document.getElementById("demo");
el.style.background = "blue";
el.style.color = "white";
console.log("style changed");
`, "c8_2")}
    ${codeBox("querySelectorAll", `
let allBoxes = document.querySelectorAll(".box");
console.log(allBoxes.length);
`, "c8_3")}
  `;
}

function showChapter9() {
  const container = document.getElementById("chapterContent");

  container.innerHTML = `
    <h2>Chapter 9 – JavaScript Events & Validation</h2>

    <div id="domPlayground"
      style="border:2px dashed gray;padding:15px;margin-bottom:20px;background:#fafafa">
      
      <button id="btn">Click Me</button><br><br>
      <input id="textInput" placeholder="Type something"><br><br>

      <div id="buttonsBox">
        <button>Button 1</button>
        <button>Button 2</button>
        <button>Button 3</button>
      </div>
    </div>

    ${codeBox("Click Event", `
console.log(" Click Event RUN OK");

const btn = document.getElementById("btn");
btn.addEventListener("click", function () {
  console.log("Button clicked");
});
`, "c9_1")}

    ${codeBox("Keyboard Event", `
console.log(" Keyboard Event RUN OK");

const input = document.getElementById("textInput");
input.addEventListener("keyup", function () {
  console.log(input.value);
});
`, "c9_2")}

    ${codeBox("Event Delegation", `
console.log(" Delegation RUN OK");

const box = document.getElementById("buttonsBox");
box.addEventListener("click", function (e) {
  if (e.target.tagName === "BUTTON") {
    console.log(e.target.innerText + " clicked");
  }
});
`, "c9_5")}
  `;
}


function showAboutMe() {
  main.innerHTML = `
    <h2 style="text-align:center">About Me</h2>
    <div style="
      max-width:500px;
      margin:20px auto;
      border:2px solid #4b5bdc;
      padding:20px;
      border-radius:10px;
      background:#f9f9f9;
      text-align:center;
    ">
      <img src="Yahye.jpg" alt="my photo" style="width:150px;height:150px;border-radius:50%;object-fit:cover;border:3px solid #4b5bdc;margin-bottom:15px;">
      <p><b>Name:</b> YAHYE FARAH ISE</p>
      <p><b>University:</b> JAMHURIYA</p>
      <p><b>Class:</b> CNS242</p>
      <p><b>Skills:</b> Self-learning and Research</p>
      <p><b>ID:</b> C6240118</p>
      <p><b>Gmail:</b> moalimy18@gmail.com</p>
      <p><b>Number:</b> 618611466</p>
      <p><b>Teacher:</b> Jamiila</p>
      <p>
        <b>Links:</b>
        <a href="https://www.google.com/search?q=pizza+restaurant" target="_blank">Pizza</a> |
        <a href="https://www.google.com/search?q=Papa+John%27s+Pizza" target="_blank">Papa John's Pizza</a>
      </p>
    </div>
  `;
}

function showContact() {
  main.innerHTML = `
    <h2 style="text-align:center">Contact Us</h2>
    <form id="contactForm" style="width:300px;margin:20px auto;display:flex;flex-direction:column;gap:10px">
      <input id="name" placeholder="Full Name">
      <input id="email" placeholder="Email">
      <textarea id="message" placeholder="Your Message"></textarea>
      <span id="error" style="color:red;font-size:14px"></span>
      <button type="submit">Submit</button>
    </form>
  `;

  const form = document.getElementById("contactForm");
  const error = document.getElementById("error");

  form.onsubmit = e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    if (!name || !email || !message) { error.textContent = "Fadlan dhammaan meelaha buuxi."; return; }
    if (!email.includes("@")) { error.textContent = "Email sax ah geli."; return; }
    error.style.color = "green";
    error.textContent = "Fariinta waa la diray ✔";
    form.reset();
  };
}

// ===== NAV ITEMS =====
const navItems = [
  { name: "HOME", action: showHome },
  { name: "SERVICE", action: showService },
  { name: "ABOUT ME", action: showAboutMe },
  { name: "CONTACT US", action: showContact }
];

// ===== DESKTOP NAV LINKS =====
navItems.forEach(item => {
  const link = document.createElement("a");
  link.textContent = item.name;
  link.href = "#";
  link.style.textDecoration = "none";
  link.style.color = "#333";
  link.style.padding = "6px 10px";
  link.style.borderRadius = "6px";
  link.style.transition = "0.3s";
  link.onmouseenter = () => { link.style.background = "#4b5bdc"; link.style.color = "white"; };
  link.onmouseleave = () => { link.style.background = "transparent"; link.style.color = "#333"; };
  link.onclick = e => { e.preventDefault(); item.action(); };
  desktopNav.appendChild(link);
});

// ===== SIDE NAV LINKS =====
navItems.forEach(item => {
  const link = document.createElement("a");
  link.textContent = item.name;
  link.href = "#";
  link.style.padding = "15px";
  link.style.fontSize = "15px";
  link.style.textDecoration = "none";
  link.style.color = "white";
  link.style.borderBottom = "1px solid #d86a03ff";
  link.style.transition = "0.3s";
  link.onmouseenter = () => link.style.background = "#e67519ff";
  link.onmouseleave = () => link.style.background = "black";
  link.onclick = e => { e.preventDefault(); item.action(); sideNav.style.left = "-240px"; };
  sideNav.appendChild(link);
});

// ===== TOGGLE SIDE NAV =====
menuBtn.onclick = () => { sideNav.style.left = sideNav.style.left === "0px" ? "-240px" : "0px"; };

// ===== DEFAULT PAGE =====
showHome();
