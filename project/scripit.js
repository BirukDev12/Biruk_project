document.addEventListener("DOMContentLoaded", () => {
  
  
  

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  
  
  

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  function updateThemeButton(isLight) {
    if (!themeToggle || !themeIcon) return;

    if (isLight) {
      themeIcon.textContent = "☾";

      themeToggle.setAttribute("aria-label", "Switch to dark mode");

      themeToggle.setAttribute("aria-pressed", "true");
      themeToggle.title = "Switch to dark mode";
    } else {
      themeIcon.textContent = "☀";

      themeToggle.setAttribute("aria-label", "Switch to light mode");

      themeToggle.setAttribute("aria-pressed", "false");
      themeToggle.title = "Switch to light mode";
    }
  }

  

  let savedTheme = "dark";

  try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  } catch (error) {
    savedTheme = "dark";
  }

  document.body.classList.toggle("light-mode", savedTheme === "light");

  updateThemeButton(savedTheme === "light");

  

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = document.body.classList.toggle("light-mode");

      updateThemeButton(isLight);

      try {
        localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
      } catch (error) {
        console.log("Theme preference could not be saved.");
      }
    });
  }

  
  
  

  const navLinks = document.getElementById("navLinks");

  const navItems = document.querySelectorAll(".nav-link");

  if (navLinks) {
    navItems.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992) {
          const collapse = bootstrap.Collapse.getInstance(navLinks);

          if (collapse) {
            collapse.hide();
          }
        }
      });
    });
  }

  
  
  

  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navItems.forEach((link) => {
              link.classList.remove("active");

              if (link.getAttribute("href") === "#" + entry.target.id) {
                link.classList.add("active");
              }
            });
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
      },
    );

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }

  
  
  

  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  
  
  

  const contactForm = document.getElementById("contactForm");

  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("contactName").value.trim();

      const email = document.getElementById("contactEmail").value.trim();

      const subject = document.getElementById("contactSubject").value.trim();

      const message = document.getElementById("contactMessage").value.trim();

      

      if (!name || !email || !subject || !message) {
        formStatus.textContent = "Please complete all fields.";

        return;
      }

      

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";

        return;
      }

      

      const recipient = "birukmulugeta86@gmail.com";

      const emailSubject = encodeURIComponent(subject);

      const emailBody = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message,
      );

      const mailtoLink =
        "mailto:" +
        recipient +
        "?subject=" +
        emailSubject +
        "&body=" +
        emailBody;

      formStatus.textContent = "Opening your email application...";

      window.location.href = mailtoLink;
    });
  }
});
