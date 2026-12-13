import { useEffect } from "react";



const onScrollHandler = (e: Event) => {
    if (!e.target)
        return

    const target = e.target as Element
    if (target.classList === undefined) // ensure it's not the DOM
        return

    if (!target.classList.contains('onScrollBar')) 
        target.classList.add('onScrollBar');
};
useEffect(() => {
    document.addEventListener('scroll', onScrollHandler, true);
    return () => {
        document.removeEventListener('scroll', onScrollHandler, true);
    };
}, []);