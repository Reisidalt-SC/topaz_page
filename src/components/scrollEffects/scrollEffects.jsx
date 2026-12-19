import { useEffect } from "react";

const REVEAL_SELECTORS = [
  ".section_title",
  ".essence_field",
  ".product_field",
  ".beneficts_field",
  ".process_field",
  ".img_container",
  ".text_container",
  ".facts_field",
  ".testimonials_field",
  ".classification",
  ".advertising_buttons",
  ".advantage_field",
  ".product_add",
  ".order_details",
  ".contact_field",
  ".hours",
  ".contact_form",
  ".accordion",
  ".motto",
].join(", ");

const STAGGER_GROUPS = [
  ".essence_grid",
  ".products_grid",
  ".beneficts_grid",
  ".process_grid",
  ".history_facts",
  ".testimonials_grid",
  ".advantages",
  ".contacts_grid",
  ".accordions_grid",
];

function ScrollEffects() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const header = document.getElementById("header");
    const heroImage = document.querySelector(".hero .image_container");
    let rafId = null;

    const updateScrollVisuals = () => {
      rafId = null;
      const scrollY = window.scrollY;

      if (header) {
        header.classList.toggle("header_scrolled", scrollY > 24);
      }

      if (heroImage && !prefersReducedMotion) {
        if (window.innerWidth >= 1100 && scrollY < window.innerHeight * 1.2) {
          const offset = Math.min(scrollY * 0.06, 36);
          heroImage.style.setProperty("--hero-parallax", `${offset}px`);
        } else {
          heroImage.style.setProperty("--hero-parallax", "0px");
        }
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollVisuals);
      }
    };

    updateScrollVisuals();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    const targets = Array.from(document.querySelectorAll(REVEAL_SELECTORS));

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return () => {
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleScroll);
        if (rafId !== null) window.cancelAnimationFrame(rafId);
      };
    }

    STAGGER_GROUPS.forEach((groupSelector) => {
      const group = document.querySelector(groupSelector);
      if (!group) return;
      Array.from(group.children).forEach((child, index) => {
        const delay = Math.min(index * 70, 320);
        child.style.setProperty("--reveal-delay", `${delay}ms`);
      });
    });

    targets.forEach((el) => {
      el.classList.add("reveal_item");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal_visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("reveal_visible");
      } else {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}

export default ScrollEffects;
