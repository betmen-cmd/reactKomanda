import Hero from "../../../assets/Vector.png";
import Her from "../../../assets/facebook.png";
import He from "../../../assets/instagram.png";
import Hr from "../../../assets/linkedin.png";
import f from "../../../assets/pinterest.png";
import o from "../../../assets/twitter.png";
import helo from "../../../assets/youtube.png";
import './index.css'


function App() {
    return (
        < >
            <div className='xx container '>
                <h1 className='x'>JOIN HYDRA</h1>
                <div className='xxxx'><hr /></div>
                <h2 className='xxxxx'>Let’s Build Your VR Experience</h2>
                <div className=' g'>
                    <div className='h'>
                        <div className="xxxxxx mb-3">
                            <input type="text" className="test-input   form-control" placeholder='First Name'></input>
                        </div>
                        <div className="xxxxxxxx mb-3">
                            <input type="text" className="test-input   form-control" placeholder='Email'></input>
                        </div>
                    </div>
                    <div className='r'>
                        <div className="t mb-3">
                            <input type="text" className="test-input  form-control" placeholder='Last Name'></input>
                        </div>
                        <div className="t mb-3">
                            <input type="text" className=" test-input  form-control" placeholder=' Phone Number'></input>
                        </div>
                    </div>
                </div>
                <div className='b'>
                    <div className="bbb mb-3">
                        <input type="text" className=" test-input form-control" placeholder=' Subject'></input>
                    </div>
                </div>
                <div className='hr'>
                    <textarea className='ffff' placeholder="Tell Us Something..."></textarea>
                </div>
                <div>
                    <button type="button" className="btnk ">SEND TO HYDRA</button>
                </div>
            </div>
            <div>

            </div>
            <div className=''>



                <div className="ff container ">
                    <div className="text-center py-3">
                        <img className='mayli' src={Hero} alt="Hero" />
                    </div>
                    <div className='qqq'>

                    </div>
                    <div className="">
                        <ul className='blamadm '>
                            <li className='ll'>ABOUT</li>
                            <li className='ll'>SERVICES</li>
                            <li className='ll'>TECHNOLOGIES</li>
                            <li className='ll'>HOW TO</li>
                            <li className='ll'>JOIN HYDRA</li>
                        </ul>
                    </div>
                    <div>

                    </div>
                    <div className='qqq'>

                    </div>
                    <div className='dddd'>
                        <ul className='blamadm '>
                            <li className='ll'>F.A.Q</li>
                            <li className='ll'>SITEMAP</li>
                            <li className='ll'>CONDITIONS</li>
                            <li className='ll'>LICENSES</li>
                        </ul>

                    </div>
                    <div className='qqq'>

                    </div>
                    <div>
                        <ul className='blmadm '>
                            <li>
                                SOCIALIZE WITH HYDRA
                            </li>
                            <img className='mali' src={o} alt="Hero"></img>
                            <img className='mali' src={Her} alt="Hero"></img>
                            <img className='mali' src={He} alt="Hero"></img>
                            <img className='mali' src={Hr} alt="Hero"></img>
                            <img className='mali' src={f} alt="Hero"></img>
                            <img className='mali' src={helo} alt="Hero"></img>
                            <button type="button" className="btnk btn-primary">BUILD YOUR WORLD</button>
                        </ul>

                    </div>
                    <div className='er' ></div>
                </div>
            </div>
        </>
    )
}

export default App
