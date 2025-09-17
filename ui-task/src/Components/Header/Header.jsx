import mob from './Image/mobile.png'
import search from './Image/search.png'
import logo from './Image/logo.png'
import vector2 from './Image/Vector 2.png'
import vector1 from './Image/vector1.png'
import shipping from './Image/shipping.png'
import hotspot from './Image/hotspot.png'
import AI from './Image/AI.png'

import "./Header.css"

function Header() {


    return (
        <>
        <div className="header">
            <div className="img">
                <img src={mob} alt="" />
            </div>
        </div>
        <div className="items">
            <div className="items1">
                <img src={search} alt="search" />
                <input type="text" placeholder='Search here...'/>
            </div>
            <div className="logo">
                <img src={logo} alt="logo" />
            </div>
            <div className="buttons">
                <button className='subs '>SUBSCRIBE</button>
                <button className='sign-in'>SIGN IN</button>
            </div>
        </div>
        <div className="navbar">
            <div className="vector2">
                <img src={vector2} alt="vector" />
            </div>
            <div className="nav-items">
                <ul className='list-items'>
                    <li style={{color: "red"}}>Home</li>
                    <li>categories</li>
                    <li>IR prime</li>
                    <li>Events</li>
                    <li>Book Store</li>
                    <li>Newsletter</li>
                    <li>Video</li>
                </ul>
            </div>
            <div className="date">
                <img src={vector1} alt="" />
                <p>Wednesday,17Sep 2025</p>
            </div>

        </div>
        <div className="second-nav">
            <ul>
                <li>Fashion & Lifestyle</li>
                <li>Beauty & Wellness</li>
                <li>Food & Beverage</li>
                <li>Consumer Durable & IT</li>
                <li>Entertainment</li>
                <li>Home Decor & Furnishing</li>
                <li>Speciality Retail</li>
            </ul>
        </div>
        <div className="images">
            <div className="hotspot">
                <img src={hotspot} alt="" />
                <div className="text">
                    <h5 style={{color : "red"}}>HOTSPOTS</h5>
                    <p>Luxury Hotspots : 5 most expensive high streets in the...</p>
                </div>

            </div>
            <div className="AI">
                <img src={AI} alt="" />
                <div className="AI-text">
                    <h5 style={{color: "red"}}>AI</h5>
                    <p>5 ways to Leverage the power of chatgpt in retail</p>
                </div>
            </div>
            <div className="shipping">
                <img src={shipping} alt="" />
                <div className="shipping-text">
                    <h5 style={{color: "red"}}>SHIPPING</h5>
                    <p>Reliance to open 250 azarte stores in 2-3 years</p>
                </div>
            </div>
        </div>
        
        </>
    )
}

export default Header