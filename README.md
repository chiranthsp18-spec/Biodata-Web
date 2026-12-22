# Biodata-Web
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Chiranthgouda | Resume and Bio-data</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<nav>
  <a href="#personal">Personal</a><a href="#education">Education</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
  <button id="theme">Dark mode</button>
</nav>
<main>
<header>
  <!-- Photo: replace the text with <img src="photo.jpg" alt="My photo"> -->
  <div class="photo">Your photo</div>
  <div>
    <h1>Chiranthgouda</h1>
    <p>Computer Science and Engineering student<br>USN: 2AV24CS034</p>
    <button id="print">Print or save as PDF</button>
  </div>
</header>

<section id="personal"><h2>Personal details</h2><div>
<p><strong>Career objective:</strong> To build useful web applications and grow as a software developer while applying what I learn in computer science.</p>
<table>
<tr><th>Date of birth</th><td>18/11/2005</td></tr>
<tr><th>Gender</th><td>Male</td></tr>
<tr><th>Father’s name</th><td>Shankargouda</td></tr>
<tr><th>Mother’s name</th><td>Manjula</td></tr>
<tr><th>Nationality</th><td>Indian</td></tr>
<tr><th>Languages known</th><td>[Kannada, English, Hindi]</td></tr>
<tr><th>Hobbies</th><td>Learning technology and reading books</td></tr>
</table></div></section>

<section id="education"><h2>Education</h2><div>
<table>
<tr><th>B.E. in CSE, 2026–27 (current)</th><td>A.G.M Rural College of Engineering and Technology, Varur, Hubballi (VTU). CGPA: 8.0</td></tr>
<tr><th>PUC</th><td>Creative PU College, Karkala, Udupi (D). Year: 2024. Marks: 489</td></tr>
<tr><th>SSLC</th><td>Christ King School, Karkala, Udupi (D). Year: 2022. Marks: 533</td></tr>
</table></div></section>

<section id="skills"><h2>Skills</h2><div>
<ul><li>HTML, CSS, JavaScript, jQuery</li><li>[Programming languages, e.g. C, Java, Python]</li><li>[Soft skills]</li></ul>
</div></section>

<section id="projects"><h2>Projects</h2><div>
<p><strong>Personal bio-data website:</strong> A responsive site built with HTML, CSS, JavaScript and jQuery, with collapsible sections, dark mode and form validation.</p>
</div></section>

<section id="contact"><h2>Contact</h2><div>
<p>Email: chiranthsp18@gmail.com<br>Phone: 9353454880<br>Address: Hubballi, Karnataka</p>
<form id="form" novalidate>
  <input id="name" placeholder="Your name" aria-label="Your name">
  <input id="email" type="email" placeholder="Your email" aria-label="Your email">
  <textarea id="message" rows="4" placeholder="Your message" aria-label="Your message"></textarea>
  <button>Check message</button>
  <p id="status" role="status"></p>
</form></div></section>
</main>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
<script src="script.js"></script>
</body>
</html>
