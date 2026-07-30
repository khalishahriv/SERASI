import { Menu } from "lucide-react";

interface HeaderProps {
    onMenuClick: () => void;
}

function Header({ onMenuClick }: HeaderProps) {

    return (

        <header className="header">

            <button
                className="hamburger"
                onClick={onMenuClick}
            >
                <Menu size={24}/>
            </button>

        </header>

    );

}

export default Header;