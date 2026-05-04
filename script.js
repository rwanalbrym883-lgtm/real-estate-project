document.addEventListener("DOMContentLoaded", () => {
  fetch("header.html")
    .then(res => res.text())
    .then(data => {
      const header = document.getElementById("header");

      if (header) {
        header.innerHTML = data;

        const currentPage = window.location.pathname.split("/").pop() || "index.html";
        const links = document.querySelectorAll(".simple-header a");

        links.forEach(link => {
          const href = link.getAttribute("href");

          if (
            href === currentPage ||
            (currentPage === "portal-empty.html" && href === "portal.html")
          ) {
            link.classList.add("active");
          }
        });
      }
    });

  const dots = document.querySelectorAll(".slider-dots span");

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      dots.forEach(d => d.classList.remove("active"));
      dot.classList.add("active");
    });
  });

  const days = document.querySelectorAll(".day");

  days.forEach(day => {
    day.addEventListener("click", () => {
      document.querySelector(".day.active")?.classList.remove("active");
      day.classList.add("active");
    });
  });
});


