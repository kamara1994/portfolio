// Runs before the first paint, including on routes without the main navigation.
export const themeInitScript = `try{var m=new URLSearchParams(location.search).get('sky')||localStorage.getItem('portfolio-hire-sky-mode');var h=new Date().getHours();document.documentElement.dataset.theme=m==='day'||(m!=='night'&&h>=6&&h<18)?'day':'night'}catch(e){}`

