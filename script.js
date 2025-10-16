(function () {
  const select = (selector, parent = document) =>
    parent.querySelector(selector);
  const selectAll = (selector, parent = document) =>
    Array.from(parent.querySelectorAll(selector));

  const loadingScreen = select(".loading-screen");
  const mainContent = select(".main-content");
  const header = select(".site-header");
  const menuToggle = select(".menu-toggle");
  const mobileNav = select(".mobile-nav");
  const navButtons = selectAll("[data-scroll]");

  const hideLoading = () => {
    if (!loadingScreen || loadingScreen.classList.contains("is-hidden")) return;

    loadingScreen.classList.add("is-hidden");
    setTimeout(() => {
      loadingScreen.style.display = "none";
      document.body.classList.remove("is-loading");
      mainContent?.classList.add("visible");
    }, 800);
  };

  if (document.readyState === "complete") {
    setTimeout(hideLoading, 500);
  } else {
    window.addEventListener("load", () => {
      setTimeout(hideLoading, 2000);
    });
  }

  const handleScroll = () => {
    if (!header) return;
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });

  const closeMobileMenu = () => {
    menuToggle?.classList.remove("open");
    mobileNav?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.classList.toggle("open");
    if (mobileNav) {
      mobileNav.classList.toggle("open", isOpen);
    }
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const targetId = button.getAttribute("data-scroll");
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      if (mobileNav?.classList.contains("open")) {
        closeMobileMenu();
      }
    });
  });

  const animatedElements = selectAll("[data-animate]");
  if ("IntersectionObserver" in window && animatedElements.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            selectAll(".gradient-bar", entry.target).forEach((bar) => {
              bar.classList.add("active");
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -10%" },
    );

    animatedElements.forEach((element) => observer.observe(element));
  } else {
    animatedElements.forEach((element) => {
      element.classList.add("is-visible");
      selectAll(".gradient-bar", element).forEach((bar) => {
        bar.classList.add("active");
      });
    });
  }
})();
