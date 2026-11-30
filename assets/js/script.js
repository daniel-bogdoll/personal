'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
// sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });


// Section-scoped filters
const filterGroups = document.querySelectorAll("[data-filter-group]");

for (const group of filterGroups) {
  const select = group.querySelector("[data-select]");
  const selectValue = group.querySelector("[data-selecct-value]");
  const filterButtons = group.querySelectorAll("[data-filter-btn]");
  const selectItems = group.querySelectorAll("[data-select-item]");
  const filterItems = group.querySelectorAll("[data-filter-item]");

  const filterFunc = (selectedValue) => {
    for (const item of filterItems) {
      item.classList.toggle(
        "active",
        selectedValue === "all" || selectedValue === item.dataset.category,
      );
    }
  };

  const setFilter = (control) => {
    const selectedValue = (
      control.dataset.filterValue || control.textContent
    ).trim().toLowerCase();

    if (selectValue) {
      selectValue.textContent = control.textContent.trim();
    }

    filterFunc(selectedValue);

    for (const button of filterButtons) {
      button.classList.toggle(
        "active",
        (button.dataset.filterValue || button.textContent).trim().toLowerCase() ===
          selectedValue,
      );
    }
  };

  if (select) {
    select.addEventListener("click", function () {
      elementToggleFunc(this);
    });
  }

  for (const item of selectItems) {
    item.addEventListener("click", function () {
      setFilter(this);
      if (select) {
        elementToggleFunc(select);
      }
    });
  }

  for (const button of filterButtons) {
    button.addEventListener("click", function () {
      setFilter(this);
    });
  }
}

const thesesToggle = document.querySelector("[data-theses-toggle]");
const thesesContent = document.querySelector("[data-theses-content]");

if (thesesToggle && thesesContent) {
  thesesToggle.addEventListener("click", function () {
    const isExpanded = this.getAttribute("aria-expanded") === "true";

    this.setAttribute("aria-expanded", String(!isExpanded));
    this.textContent = isExpanded ? "Show Theses ▼" : "Hide Theses ▲";
    thesesContent.classList.toggle("visible", !isExpanded);
    thesesContent.setAttribute("aria-hidden", String(isExpanded));
    thesesContent.inert = isExpanded;
  });
}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// Single-page section navigation
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll(".main-content > article");

const setCurrentSection = function (sectionId) {
  for (const link of navigationLinks) {
    const isCurrent = link.hash === `#${sectionId}`;
    link.classList.toggle("active", isCurrent);

    if (isCurrent) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
};

for (const link of navigationLinks) {
  link.addEventListener("click", function () {
    setCurrentSection(this.hash.slice(1));
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleSections.length > 0) {
        setCurrentSection(visibleSections[0].target.id);
      }
    },
    {
      rootMargin: "-20% 0px -65% 0px",
      threshold: [0, 0.25, 0.5, 0.75, 1],
    },
  );

  for (const page of pages) {
    sectionObserver.observe(page);
  }
}
