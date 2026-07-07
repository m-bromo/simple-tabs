const tabButtons = document.querySelectorAll(".tab-button")
const tabs = document.querySelectorAll(".tab-content")

tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
        tabs.forEach(tab => tab.classList.remove("active"))

        tabButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const tab = document.getElementById(button.dataset.tab);
        tab.classList.add("active");
    })
})
