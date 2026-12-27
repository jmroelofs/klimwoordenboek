export default function activeLink(links) {
    let currentLink;

    const setActive = () => {
        currentLink
            ?.classList.remove('active-link');
        (currentLink = [...links].find(link => link.hash === window.location.hash))
            ?.classList.add('active-link');
    }

    setActive();
    window.addEventListener('hashchange', setActive, { passive: true });
}
