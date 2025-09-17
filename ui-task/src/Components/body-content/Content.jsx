import Rahul from './images/rahulgandhi.png'
import img1 from './images/image1.png'
import img2 from './images/image2.png'
import img3 from './images/image3.png'
import image1 from './images/img1.png'
import image2 from './images/img2.png'
import text1 from './images/text1.png'
import text2 from './images/text2.png'
import text3 from './images/text3.png'
import text4 from './images/text4.png'
import text5 from './images/text5.png'


import "./content.css";

function Content(){

    return(
        <>
        <div className="Content">
            <div className="Rahul-content">
                <div className="rahul">
                    <img src={Rahul} alt="" />
                    <div className="rahul-text">
                        <h5 style={{color:"red"}}>IN FOCUS</h5>
                        <h4>Rahul Gandhi in Manipur : Chopper Ride After Women Protesters Surround Car</h4>
                        <p>Rahul Gandhi</p>
                    </div>
                </div>
                <div className="rahul-content2">
                    <div className="img1">
                        <img src={img1} alt="" />
                        <div className="img1-text">
                            <h6 style={{color:"red"}}>SELECT CITY WALK</h6>
                            <p>Wow ! Momo Foods enters Bhopal with Wow!</p>
                            <p>#City walk</p>
                        </div>
                        

                    </div>
                    <hr />
                    <div className="img2">
                        <img src={img2} alt="" />
                        <div className="img2-text">
                            <h6 style={{color: "red"}}>FOOD & BEVERAGE</h6>
                            <p>KFC Opens anotheroutlet in punjab opens another outlet in punjab</p>
                            <p>#Beverage</p>
                        </div>
                    </div>
                    <hr />
                    <div className="img3">
                        <img src={img3} alt="" />
                        <div className="img3-text">
                            <h6 style={{color: "red"}}>SELECT CITY WALK</h6>
                            <p>FNP Ferns N petals Appoint Ashish goel</p>
                            <p>#City Walk</p>
                        </div>
                    </div>

                </div>
            </div>
            <div className="latest">
                <h4>Latest News</h4>
                <div className="image1">
                    <img src={image1} alt="" />
                    <h5>UnWrapping the Archies revention plan</h5>
                </div>
                <div className="image2">
                    <img src={image2} alt="" />
                    <h5>How AI is enhancing Stores, how AI is enhancing Stores</h5>
                </div>
                <hr />
                <div className="text1">
                    <img src={text1} alt="" /><br />
                   
                    <img src={text3} alt="" /><br />
                    <hr />
                     <img src={text2} alt="" /><br />
                    <img src={text4} alt="" /><br />
                    
                </div>
            </div>
            
        </div>
        </>
    )
}

export default Content;