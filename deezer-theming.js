const html = document.querySelector("html");
html.style = "color-scheme: light dark";

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
    const newColorScheme = event.matches ? "dark" : "light";
    if (newColorScheme === "dark") {
     	html.setAttribute("data-theme", "dark");
    } else {
    	html.setAttribute("data-theme", "light");
    }
});



if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTimeout(() => {
        html.setAttribute("data-theme", "dark");
    }, 2000);   
}
