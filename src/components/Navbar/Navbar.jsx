
import "./Navbar.css";
import profile from "../../assets/profile.png";
import {Link} from 'react-router-dom'
import {
    FaChevronDown,
    FaSearch,
    FaBell,
    FaRegUser,
    FaQuestionCircle,
    FaSignOutAlt
} from "react-icons/fa";

import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../Services/firebase";

export function Navbar() {

    const [dropdown, setDropdown] = useState(false);

    const handleSignOut = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.log("Logout Error:", error.message);
        }
    };

    return (
        <nav className="Navbar">
           <div className="nav-left">
               <img className="logo"src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
                    alt="Netflix"
                />

                <div className="nav-links">

                <Link to="/home">Home</Link>

<Link to="/home">TV Shows</Link>

<Link to="/home">Movies</Link>

<Link to="/home">New & Popular</Link>

<Link to="/my-list">My List</Link>

                </div>

            </div>

            <div className="nav-right">

                <FaSearch className="nav-icon" />

                <p className="children">Children</p>

                <FaBell className="nav-icon" />

                
                <div className="profile-container">

                    <div className="profile-button" onClick={() => setDropdown(!dropdown)}>
                        <img className="avatar"src={profile} alt="Profile"/>
                        <FaChevronDown className="dropdown-arrow" />
                    </div>

                    {dropdown && (

                        <div className="dropdown-menu">

                            <div className="dropdown-item">
                                <FaRegUser />
                                <span>Manage Profiles</span>
                            </div>

                            <div className="dropdown-item">
                                <FaRegUser />
                                <span>Account</span>
                            </div>

                            <div className="dropdown-item">
                                <FaQuestionCircle />
                                <span>Help Center</span>
                            </div>

                            <hr />

                            <button className="signout-btn"onClick={handleSignOut}>
                            
                                <FaSignOutAlt />
                                <span>Sign Out of Netflix</span>
                            </button>

                        </div>

                    )}

                </div>

            </div>

        </nav>
    );
}