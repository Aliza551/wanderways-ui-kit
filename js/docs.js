
const sections = document.querySelectorAll(
  ".docs-intro, .docs-section"
);

const navLinks = document.querySelectorAll(".docs-nav a");

// Active section tracking
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const currentId = entry.target.id;

        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentId}`
          );
        });
      }
    });
  },
  {
    rootMargin: "-20% 0px -65% 0px"
  }
);

sections.forEach((section) => observer.observe(section));

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("docs-navigation");
const sidebar = document.querySelector(".docs-sidebar");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  sidebar.classList.toggle("menu-open", isOpen);

  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after selecting a section
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    sidebar.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
