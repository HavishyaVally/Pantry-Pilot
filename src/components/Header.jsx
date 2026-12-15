import React from "react"
import logo from "../assets/logo.png"
export default function Header() {
    return (
        <header className="shadow-sm fixed top-0 w-full inset-x-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
            <img src={logo} alt="Chef Claude Logo" />
            <h1 onClick={() => window.location.reload()}>Pantry Pilot</h1>
        </header>
    )
}