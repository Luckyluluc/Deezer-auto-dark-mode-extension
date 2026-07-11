const html = document.querySelector("html");

// Case 1: Deezer web app is already open and theme is changed
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
    const newColorScheme = event.matches ? "dark" : "light";
    if (newColorScheme === "dark") {
     	html.setAttribute("data-theme", "dark");
    } else {
    	html.setAttribute("data-theme", "light");
    }
});

// Case 2: Deezer web app loads
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTimeout(() => {  // 2 sec timeout is needed to avoid the setting to be overridden  
        html.setAttribute("data-theme", "dark");
    }, 2000);   
}
