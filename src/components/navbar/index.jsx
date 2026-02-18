import navLogo from '../../assets/NavLogo.png'
import lavash from '../../assets/lavash.png'
import { NavLink } from 'react-router-dom';

const index = () => {
    return (
        <div>
            {/* desktop */}
            <div className="container d-lg-flex align-items-center justify-content-between py-4 py-xl-5 d-none">
                <div className="">
                    <img src={navLogo} alt="" />
                </div>
                <div className="d-flex gap-3 gap-xl-5">
                    <NavLink className="text-decoration-none text-white" to="/about">
                        ABOUT
                    </NavLink>
                    <NavLink className="text-decoration-none text-white" to="/services">
                        SERVICES
                    </NavLink>
                    <NavLink className="text-decoration-none text-white" to="/technologies">
                        TECHNOLOGIES
                    </NavLink>
                    <NavLink className="text-decoration-none text-white" to="/howto">
                        HOW TO
                    </NavLink>
                </div>
                <div className="d-flex gap-4">
                    <button className='btn border-white border-2 rounded-5 px-3 py-1 py-xl-2 px-xl-4 text-white'>
                        CONTACT US
                    </button>
                    <button className='btn btnBG rounded-5 border-0 fw-bold px-3 py-1 py-xl-2 px-xl-4'>
                        JOIN HYDRA
                    </button>
                </div>
            </div>
            {/* mobile */}
            <div className="d-flex d-lg-none py-3 align-items-center justify-content-between container">
                <div className="">
                    <img src={navLogo} alt="" />
                </div>
                <div className="">
                    <img src={lavash} alt="" />
                </div>
            </div>
        </div>
    );
};

export default index;