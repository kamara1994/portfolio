// Default to night before first paint. Keep a manually selected theme for this tab session.
export const themeInitScript = `try{var q=new URLSearchParams(location.search).get('sky');var m=q==='day'||q==='night'?q:sessionStorage.getItem('portfolio-theme-session');document.documentElement.dataset.theme=m==='day'?'day':'night'}catch(e){document.documentElement.dataset.theme='night'}`
