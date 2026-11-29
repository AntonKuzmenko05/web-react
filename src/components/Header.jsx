import {useTheme} from "../context/ThemeContext.jsx";


export default function Header() {
    const {theme, toggleTheme} = useTheme()

    return (
        <header className="header">
            <h1 className="header__title">Лабораторна робота № 10</h1>
            <nav className="nav" aria-label="Головна навігація">
                <a className="nav__link" href="#">Головна</a>
                <a className="nav__link" href="#">Про нас</a>
                <a className="nav__link" href="#">Контакти</a>
                <div className="flex ml-auto gap-0.5">
                    <button
                        type="button"
                        className="nav__link nav__link--cta"
                        onClick={toggleTheme}
                        title="Перемикач теи"
                    >
                        {theme === 'light' ? 'Темна' : 'Світла'}
                    </button>
                </div>
            </nav>
        </header>
    )
}