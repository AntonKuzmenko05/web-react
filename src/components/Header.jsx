import {useTheme} from "../context/ThemeContext.jsx";
import {NavLink} from "react-router";


export default function Header() {
    const {theme, toggleTheme} = useTheme()

    const baseClass = "nav__link";

    function getNavLinkClass({isActive, isPending}) {
        let classes = baseClass;
        if (isPending) {
            classes += " nav__link--pending";
        }
        if (isActive) {
            classes += " nav__link--active";
        }
        return classes;
    }
    return (
        <header className="header">
            <h1 className="header__title">Лабораторна робота № 12</h1>
            <nav className="nav" aria-label="Головна навігація">
                <NavLink
                    to="/"
                    end
                    className={getNavLinkClass}
                >
                    Головна
                </NavLink>

                <NavLink
                    to="/about"
                    className={getNavLinkClass}
                >
                    Про нас
                </NavLink>

                <NavLink
                    to="/contacts"
                    className={getNavLinkClass}
                >
                    Контакти
                </NavLink>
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