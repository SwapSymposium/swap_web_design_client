import React from 'react';
import { X } from 'lucide-react';
import { NavLink, useParams } from 'react-router-dom';
import Login from '../assets/login.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClipboardList, faGear, faUsersGear, faFileCircleCheck, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';

function SideBar({ onClose }) {

    const { userId } = useParams();

    const navItems = [
        { name: 'Guidelines', path: `/layout/${userId}/guidelines`, icon: faClipboardList, show: true },
        { name: 'MCQ Quiz', path: `/layout/${userId}/quiz`, icon: faFileCircleCheck, show: true },
        { name: 'Settings', path: `/layout/${userId}/settings`, icon: faGear, show: userId === 'ADMIN' },
        { name: 'Manage', path: `/layout/${userId}/manage`, icon: faUsersGear, show: userId === 'ADMIN' },
        { name: 'Report', path: `/layout/${userId}/report`, icon: faClipboardList, show: userId === 'ADMIN' },
        { name: 'Logout', path: '/', icon: faRightFromBracket, show: true },
    ];

    const renderNavItem = (item) => (

        <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
                `group flex items-center gap-3 px-2 py-2 rounded-lg transition-all duration-200 
                    ${isActive ? 'bg-white shadow-sm' : 'hover:bg-white/10'}`
            }
        >
            {({ isActive }) => (
                <>
                    <div
                        className={`w-7 h-7 flex items-center justify-center rounded-md border transition-all duration-300
                            ${isActive
                                ? 'bg-green-600 border-green-600 shadow-md'
                                : 'bg-white border-gray-200 shadow-sm hover:border-green-400 hover:shadow-md'
                            }`}
                    >
                        <FontAwesomeIcon
                            icon={item.icon}
                            className={`w-5 h-5 transition-colors duration-300
                                ${isActive
                                    ? 'text-white'
                                    : 'text-green-600 group-hover:text-green-500'
                                }`}
                        />
                    </div>
                    <span
                        className={`font-medium tracking-wide transition-colors duration-300
                        ${isActive ? 'text-green-600' : 'text-gray-100 group-hover:text-white'}`}
                    >
                        {item.name}
                    </span>

                </>
            )}
        </NavLink>
    )

    return (
        <div
            className="fixed top-0 left-0 h-full w-72 py-6 px-4 
                    bg-gradient-to-br from-green-800 via-green-700 to-green-600
                    bg-opacity-95 backdrop-blur-xl
                    shadow-2xl border-r border-white/20
                    z-30 overflow-y-auto transition-transform duration-300"
        >
            <button
                className="absolute top-4 right-4 hover:bg-white/30 p-1 transition"
                onClick={onClose}
            >
                <X className="h-5 w-5 text-white" />
            </button>
            <div className="flex flex-col items-center gap-3 mt-12 mb-8">
                <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-white/30 blur-lg"></div>
                    <img
                        src={Login}
                        alt="Profile"
                        className="w-20 h-20 rounded-full shadow-lg border-2 border-white relative z-10"
                    />
                </div>
                <span className="text-white font-bold text-md mt-3 uppercase tracking-wide">{userId}</span>
            </div>
            <nav className="flex flex-col gap-2.5">
                {navItems.filter(item => item.show).map(renderNavItem)}
            </nav>
        </div>
    )
}

export default SideBar;