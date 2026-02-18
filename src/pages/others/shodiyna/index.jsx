import component from "../../../assets/Component 1.png"
import mask from "../../../assets/Mask group (1).png"
import vector7 from "../../../assets/Vector 7.png"
import vector1 from "../../../assets/Vector 8.png"
import ellipse from "../../../assets/Ellipse 1 (2).png"
import mask5 from "../../../assets/Mask group (2).png"
import mask3 from "../../../assets/Mask group (3).png"
import mask2 from "../../../assets/Mask group (4).png"
import mask1 from "../../../assets/Mask group (5).png"
import vector from "../../../assets/Vector 13.png"
import svg from "../../../assets/chevron-small-down-1.svg"
import svg2 from "../../../assets/chevron-small-down.svg"
import './index.css'

function App() {

    return (
        <>
            <div className="body position-relative mb-5 d-none d-xl-block">
                <div className="container">
                    <div className="section-1 d-flex mt-5">
                        <div>
                            <div className="div-is-a-div d-flex">
                                <div className="text-div">
                                    <h1 className="sextion-1-title text-white">INTRODUCTION</h1>
                                    <h1 className="sextion-1-title-text ms-0 text-white-50">TO HYDRA VR</h1>
                                </div>
                                <img className="mt-4" src={component} alt="" />
                                <p className="title-text text-white-50 ms-5 col-5">Vitae sapien pellentesque habitant morbi tristique senectus et netus et. Feugiat
                                    nibh sed pulvinar proin gravida hendrerit lectus. Mi sit amet mauris commodo
                                    quis imperdiet massa tincidunt nunc. Viverra aliquet eget sit amet tellus. Ornare
                                    lectus sit amet est placerat in. Lectus magna fringilla urna porttitor rhoncus vitae.</p>
                            </div>

                            <div className="d-flex justfiy-content-beetwen">
                                <div className="section1-title">
                                    <img className="mt-5 me-5" src={mask} alt="" />
                                </div>
                                <div className="ms-5 mt-5 pt-5">
                                    <h2 className="text-white">ABOUT</h2>
                                    <h2 className="text-white-50">HYDRA VR</h2>
                                    <p className="text-white col-9 mt-5">Eget mi proin sed libero enim sed faucibus turpis. Nisl rhoncus mattis rhoncus
                                        urna neque viverra justo. Vivamus at augue eget arcu dictum. Ultrices gravida
                                        dictum fusce ut placerat orci. Aenean et tortor at risus viverra adipiscing at in.
                                        Mattis aliquam faucibus purus in massa. Est placerat in egestas erat imperdiet
                                        sed. Consequat semper viverra nam libero justo laoreet sit amet. Aliquam
                                        etiam erat velit scelerisque in dictum non consectetur a. Laoreet sit amet
                                        cursus sit amet. Vel eros donec ac odio tempor orci dapibus. Sem nulla pha
                                        retra diam sit amet nisl suscipit adipiscing bibendum. Leo a diam sollicitudi
                                        n tempor.</p>
                                    <button className="button-type rounded-5 py-2 px-4 mt-3">
                                        LET’S GET IN TOUCH
                                    </button>
                                </div>
                            </div>


                        </div>
                    </div>
                </div>
                <img className="position-absolute vectorSH img-fluid" src={vector7} alt="" />
                <img className="position-absolute vectormin img-fluid" src={vector} alt="" />


                <div className="container">
                    <div className="section-2">
                        <div className="div-is-a-div d-flex mt-5 p-5">
                            <div className="text-div">
                                <h1 className="sextion-1-title text-white">WHY BUILD</h1>
                                <h1 className="sextion-1-title-text ms-0 text-white-50">WITH HYDRA?</h1>
                            </div>
                            <img className="mt-4 ms-2" src={component} alt="" />
                            <p className="title-text text-white-50 ms-5 col-6">Vitae sapien pellentesque habitant morbi tristique senectus et netus et. Feugiat
                                nibh sed pulvinar proin gravida hendrerit lectus. Mi sit amet mauris commodo
                                quis imperdiet massa tincidunt nunc. Viverra aliquet eget sit amet tellus. Ornare
                                lectus sit amet est placerat in. Lectus magna fringilla urna porttitor rhoncus vitae.</p>
                        </div>
                        <div className="div-is-a-div-2 d-flex">
                            <div className="img-div rounded-5 p-5">
                                <img className="img-div-bg-img" src={ellipse} alt="" />
                                <img className="img-div-img" src={mask5} alt="" />
                                <h3 className="img-div-title text-white d-flex justify-content-center">SIMULATION</h3>
                                <img className="img-div-img-title" src={vector} alt="" />
                                <p className="img-div-text text-white-50">Vitae sapien pellentesque habitant morbi
                                    nunc. Viverra aliquet  porttitor rhoncus
                                    libero justo laoreet sit amet vitae.</p>
                                <button className="img-div-btn rounded-5 py-3 px-5 ms-3">TRY IT NOW</button>
                            </div>
                            <div className="img-div ms-3 rounded-5 p-5">
                                <img className="img-div-bg-img" src={ellipse} alt="" />
                                <img className="img-div-img" src={mask3} alt="" />
                                <h3 className="img-div-title text-white d-flex justify-content-center">EDUCATION</h3>
                                <img className="img-div-img-title" src={vector} alt="" />
                                <p className="img-div-text text-white-50">Vitae sapien pellentesque habitant morbi
                                    nunc. Viverra aliquet  porttitor rhoncus
                                    libero justo laoreet sit amet vitae.</p>
                                <button className="img-div-btn rounded-5 py-3 px-5 ms-3">TRY IT NOW</button>
                            </div>
                            <div className="img-div ms-3 rounded-5 p-5">
                                <img className="img-div-bg-img" src={ellipse} alt="" />
                                <img className="img-div-img" src={mask2} alt="" />
                                <h3 className="img-div-title text-white d-flex justify-content-center">SELF-CARE</h3>
                                <img className="img-div-img-title" src={vector} alt="" />
                                <p className="img-div-text text-white-50">Vitae sapien pellentesque habitant morbi
                                    nunc. Viverra aliquet  porttitor rhoncus
                                    libero justo laoreet sit amet vitae.</p>
                                <button className="img-div-btn rounded-5 py-3 px-5 ms-3">TRY IT NOW</button>
                            </div>
                            <div className="img-div ms-3 rounded-5 p-5">
                                <img className="img-div-bg-img" src={ellipse} alt="" />
                                <img className="img-div-img" src={mask1} alt="" />
                                <h3 className="img-div-title text-white d-flex justify-content-center">OUTDOOR</h3>
                                <img className="img-div-img-title" src={vector} alt="" />
                                <p className="img-div-text text-white-50">Vitae sapien pellentesque habitant morbi
                                    nunc. Viverra aliquet  porttitor rhoncus
                                    libero justo laoreet sit amet vitae.</p>
                                <button className="img-div-btn rounded-5 py-3 px-5 ms-3">TRY IT NOW</button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            <div className="body position-relative mb-5 d-xl-none d-lg-block">
                <div className="container">
                    <div className="section-1-1 d-xl-flex mt-5">
                        <div>
                            <div className="div-is-div d-xl-flex">
                                <div className="text-1-div d-flex justify-content-center">
                                    <div className="div">
                                        <h1 className="sextion-1-1-title text-white">INTRODUCTION</h1>
                                        <h1 className="sextion-1-1-title-text ms-0 text-white-50 d-flex justify-content-center">TO HYDRA VR</h1>
                                    </div>
                                </div>
                            </div>

                            <div className="d-xl-flex justfiy-content-beetwen">
                                <div className="section-1-title d-flex justify-content-center">
                                    <img className="mt-5" src={mask} alt="" />
                                </div>
                                <div className="d-flex justify-content-center align-items-center">
                                    <div className="ms-5 mt-5 pt-5">
                                        <div className="d-flex justify-content-center">
                                            <p className="title-text text-white col-7 mt-5">Eget mi proin sed libero enim sed faucibus turpis. Nisl rhoncus mattis rhoncus
                                                urna neque viverra justo. Vivamus at augue eget arcu dictum. Ultrices gravida
                                                dictum fusce ut placerat orci. Aenean et tortor at risus viverra adipiscing at in.
                                                Mattis aliquam faucibus purus in massa. Est placerat in egestas erat imperdiet
                                                sed. Consequat semper viverra nam libero justo laoreet sit amet. Aliquam
                                                etiam erat velit scelerisque in dictum non consectetur a. Laoreet sit amet
                                                cursus sit amet. Vel eros donec ac odio tempor orci dapibus. Sem nulla pha
                                                retra diam sit amet nisl suscipit adipiscing bibendum. Leo a diam sollicitudi
                                                n tempor.</p>
                                        </div>
                                        <div className="d-flex justify-content-center">
                                            <button className="button-1-type rounded-5 py-3 px-5 mt-3">
                                                LET’S GET IN TOUCH
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* responsive  */}

                <div className="container">

                    <div className="text-center py-5 text-center">
                        <h1 className="sextion-1-title text-white d-flex justify-content-center">WHY BUILD</h1>
                        <h1 className="sextion-1-title-text ms-0 text-white-50 d-flex justify-content-center">WITH HYDRA?</h1>
                    </div>

                    <div id="carouselExample" class="carousel slide hhhh">
                        <div class="carousel-inner">
                            <div class="carousel-item active">
                                <div className="corusel-div text-white rounded-5">
                                    <div className="d-flex align-items-center justify-content-center py-5">
                                        <img class="cd" src={mask5} alt="" className="imgSctn" />
                                    </div>
                                    <h2 className="text-center">SIMULATION</h2>
                                    <div className="corusel-img-div d-flex justify-content-center align-items-center mt-4">
                                        <img className="img-div-img-title-1" src={vector} alt="" />
                                    </div>
                                    <p className="container col-6 mt-4">Vitae sapien pellentesque habitant morbi
                                        nunc. Viverra aliquet  porttitor rhoncus
                                        libero justo laoreet sit amet vitae.</p>
                                    <div className="d-flex align-items-center justify-content-center mb-5">
                                        <button className="corusel-btn rounded-5 py-2 px-5">TRY IT NOW</button>
                                    </div>
                                </div>
                            </div>
                            <div class="carousel-item">
                                <div className="corusel-div text-white rounded-5">
                                    <div className="d-flex align-items-center justify-content-center py-5">
                                        <img class="cd" src={mask3} alt="" className="imgSctn" />
                                    </div>
                                    <h2 className="text-center">EDUCATION</h2>
                                    <div className="corusel-img-div d-flex justify-content-center align-items-center mt-4">
                                        <img className="img-div-img-title-1" src={vector} alt="" />
                                    </div>
                                    <p className="container col-6 mt-4">Vitae sapien pellentesque habitant morbi
                                        nunc. Viverra aliquet  porttitor rhoncus
                                        libero justo laoreet sit amet vitae.</p>
                                    <div className="d-flex align-items-center justify-content-center mb-5">
                                        <button className="corusel-btn rounded-5 py-2 px-5">TRY IT NOW</button>
                                    </div>
                                </div>
                            </div>
                            <div class="carousel-item">
                                <div className="corusel-div text-white rounded-5">
                                    <div className="d-flex align-items-center justify-content-center py-5">
                                        <img class="cd" src={mask2} alt="" className="imgSctn" />
                                    </div>
                                    <h2 className="text-center">SELF-CARE</h2>
                                    <div className="corusel-img-div d-flex justify-content-center align-items-center mt-4">
                                        <img className="img-div-img-title-1" src={vector} alt="" />
                                    </div>
                                    <p className="container col-6 mt-4">Vitae sapien pellentesque habitant morbi
                                        nunc. Viverra aliquet  porttitor rhoncus
                                        libero justo laoreet sit amet vitae.</p>
                                    <div className="d-flex align-items-center justify-content-center mb-5">
                                        <button className="corusel-btn rounded-5 py-2 px-5">TRY IT NOW</button>
                                    </div>
                                </div>
                            </div>
                            <div class="carousel-item">
                                <div className="corusel-div text-white rounded-5">
                                    <div className="d-flex align-items-center justify-content-center py-5">
                                        <img class="cd" src={mask1} alt="" className="imgSctn" />
                                    </div>
                                    <h2 className="text-center">OUTDOOR</h2>
                                    <div className="corusel-img-div d-flex justify-content-center align-items-center mt-4">
                                        <img className="img-div-img-title-1" src={vector} alt="" />
                                    </div>
                                    <p className="container col-6 mt-4">Vitae sapien pellentesque habitant morbi
                                        nunc. Viverra aliquet  porttitor rhoncus
                                        libero justo laoreet sit amet vitae.</p>
                                    <div className="d-flex align-items-center justify-content-center mb-5">
                                        <button className="corusel-btn rounded-5 py-2 px-5">TRY IT NOW</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                            <div className="b d-flex justify-content-center">
                                <img src={svg2} alt="" />
                            </div>
                        </button>
                        <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                            <div className="b d-flex justify-content-center">
                                <img src={svg} alt="" />
                            </div>
                        </button>
                    </div>
                </div>

            </div>
        </>

    )
}

export default App