import opa from '../../assets/opa.png'
import stalba from '../../assets/stalba.png'
import strelka from '../../assets/strelka.png'
import location from '../../assets/location.png'
import telefon from '../../assets/telefon.png'
import email from '../../assets/email.png'
import Navbar from '../../components/navbar'
import Shohijahon from '../others/shohijahon'
import Abdulloh from '../others/abdulloh'
import orqa from '../../assets/background/orqa.png'
import orqa2 from '../../assets/background/orqa2.png'
import orqa3 from '../../assets/background/orqa3.png'
import orqa4 from '../../assets/background/orqa4.png'
import Shodiyona from '../others/shodiyna'
import './index.css'

const index = () => {
    return (
        <div>
            <Navbar />
            <div className="d-none d-lg-flex align-items-center justify-content-between container py-5 my-5">
                <div className="">
                    <h1 className='text-white fw-bold aa'>
                        <span className='spanBlock1'>Dive</span> Into The Depths {" "} <br />
                        Of <span className='spanBlock2'>Virtual Reality</span>
                    </h1>
                    <p className='text-white col-10 col-xl-8 pe-xl-1 py-4 bb col-xxl-6'>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        sed do eiusmod tempor incididunt ut labore et dolore
                        nisl tincidunt eget. Lectus mauris eros in vitae .
                    </p>
                    <div className="">
                        <button className='btnBG btn border-0 rounded-5 fw-bold px-5 py-3'>BUILD YOUR WORLD</button>
                        <img src={strelka} alt="" className='ps-5' />
                    </div>
                </div>
                <div className="">
                    <img src={opa} alt="" className='opa' />
                </div>
            </div>
            {/* hero mobile */}

            <div className="text-center pt-3 mt-5 d-block d-lg-none container">
                <img src={opa} className='opa2' alt="" />
                <h1 className='text-white fw-bold aa2 mt-3 pt-4'>
                    <span className='spanBlock1-1'>Dive</span> Into The Depths {" "} <br />
                    Of <span className='spanBlock2-2'>Virtual Reality</span>
                </h1>
                <button className='btnBG btn border-0 rounded-5 fw-bold px-5 py-2 mt-4'>BUILD YOUR WORLD</button>
            </div>

            {/* hero section */}

            <div className="container d-lg-flex aling-items-center justify-content-between px-5 gap-2 bgSection py-4 my-5 d-none">
                <div className="d-flex justify-content-center align-items-center gap-4 ps-4">
                    <img src={location} alt="" />
                    <div className="d-flex flex-column gap-1">
                        <p className='sectionTitle text-white fw-bold py-0 my-0'>Pay Us a Visit</p>
                        <p className='sectionText text-white py-0 my-0 opacity-75'>Union St, Seattle, WA 98101, United States</p>
                    </div>
                </div>
                <img src={stalba} alt="" />
                <div className="d-flex justify-content-center align-items-center gap-4">
                    <img src={telefon} alt="" />
                    <div className="d-flex flex-column gap-1">
                        <p className='sectionTitle text-white fw-bold py-0 my-0'>Give Us a Call</p>
                        <p className='sectionText text-white py-0 my-0 opacity-75'>(110) 1111-1010</p>
                    </div>
                </div>
                <img src={stalba} alt="" />
                <div className="d-flex align-items-center justify-content-center gap-4 pe-4">
                    <img src={email} alt="" />
                    <div className="d-flex flex-column gap-1">
                        <p className='sectionTitle text-white fw-bold py-0 my-0'>Send Us a Message</p>
                        <p className='sectionText text-white py-0 my-0 opacity-75'>Contact@HydraVTech.com</p>
                    </div>
                </div>
            </div>

            {/* karusel */}
            <div id="karusel1" className="carousel slide d-block d-lg-none bgSection hhe container py-4 my-5 ">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        {/* <img src="..." className="d-block w-100" alt="..."> */}
                        {/* <h1 className='text-white text-center'>Item1</h1> */}
                        <div className='d-flex justify-content-center align-items-center gap-4 ps-4'>
                            <img src={location} alt="" />
                            <div className="d-flex flex-column gap-1">
                                <p className='sectionTitle text-white fw-bold py-0 my-0'>Pay Us a Visit</p>
                                <p className='sectionText text-white py-0 my-0 opacity-75'>Union St, Seattle, WA 98101, United States</p>
                            </div>
                        </div>
                    </div>
                    <div className="carousel-item py-">
                        {/* <img src="..." className="d-block w-100" alt="..."> */}
                        <div className='d-flex justify-content-center align-items-center gap-4 ps-4 py-1'>
                            <img src={telefon} alt="" />
                            <div className="d-flex flex-column gap-1">
                                <p className='sectionTitle text-white fw-bold py-0 my-0'>Give Us a Call</p>
                                <p className='sectionText text-white py-0 my-0 opacity-75'>(110) 1111-1010</p>
                            </div>
                        </div>

                    </div>
                    <div className="carousel-item">
                        {/* <img src="..." className="d-block w-100" alt="..."> */}
                        <div className='d-flex justify-content-center align-items-center gap-4 ps-4 py-2'>
                            <img src={email} alt="" />
                            <div className="d-flex flex-column gap-1">
                                <p className='sectionTitle text-white fw-bold py-0 my-0'>Send Us a Message</p>
                                <p className='sectionText text-white py-0 my-0 opacity-75'>Contact@HydraVTech.com</p>
                            </div>
                        </div>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#karusel1" data-bs-slide="prev">
                    <span className="carousel-control-prev-icons" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#karusel1" data-bs-slide="next">
                    <span className="aty" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

            <Shodiyona />

            <Abdulloh />

            <Shohijahon />

            <img src={orqa} className='position-absolute orqaStalba d-none d-lg-block' alt="" />
            <img src={orqa2} className='position-absolute orqaStalba2 d-none d-lg-block' alt="" />
            <img src={orqa3} className='position-absolute orqaStalba3 d-none d-lg-block' alt="" />
            <img src={orqa4} className='position-absolute orqaStalba4 d-none d-lg-block' alt="" />

        </div>
    );
};

export default index;