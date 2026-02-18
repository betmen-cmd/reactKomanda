import { useEffect } from 'react'

import vrwomen from '../../../assets/img/wrwomwen.png'
import shadov from '../../../assets/img/shadov.png'
import crcle from '../../../assets/img/crcle.png'
import arrov from '../../../assets/img/bottomarrov.png'
import unreal from '../../../assets/img/unreal.png'
import unity from '../../../assets/img/unity.svg'
import oculos from '../../../assets/img/oculos.png'
import vive from '../../../assets/img/vive.png'
import longarrov from '../../../assets/img/longarrov.png'
import vector from '../../../assets/img/Vector 15.png'
import numbershadov from '../../../assets/img/numbershadov.png'
import numbercrcle from '../../../assets/img/numbercrcle.png'
import one from '../../../assets/img/01.png'
import two from '../../../assets/img/02.png'
import three from '../../../assets/img/03.png'
import four from '../../../assets/img/04.png'
import smalarrov from '../../../assets/img/smalarrov.png'
import coruselimg1 from '../../../assets/img/corusel-img-1.png'
import coruselimg2 from '../../../assets/img/corusel-img-2.png'
import coruselimg3 from '../../../assets/img/corusel-img-3.png'
import coruselimg4 from '../../../assets/img/corusel-img-4.png'
import maskgruup from '../../../assets/img/Mask group.png'

import './index.css'

const index = () => {
  useEffect(() => {
    document.title = 'Home'
  }, [])

  return (
    <>
      <div className='container d-none d-xl-block'>
        <div className="inner">
          <section className='section-3'>
            <div className="vrwomen">
              <img className='vrwomen-img img-fluid' src={vrwomen} />
              <h2 className='vrwomen-title main-title-section-3'>TECHNOLOGIES & HARDWARE</h2>
              <h2 className='vrwomen-subtitle'>USED BY HYDRA VR.</h2>
            </div>
            <div className="vrwomen-btn d-flex justify-content-center align-items-center">
              <img className='shadov' src={shadov} alt="Shadow" />
              <img className='crcle' src={crcle} alt="Circle" />
              <img className='arrov' src={arrov} alt="Arrow" />
            </div>
          </section>
          <section className='section-3br'>
            <div className="d-flex justify-content-between">
              <img className='unreal' src={unreal} alt="Unreal Engine" />
              <img className='unity' src={unity} alt="Unity" />
              <img className='oculos' src={oculos} alt="Oculus" />
              <img className='vive' src={vive} alt="HTC Vive" />
            </div>
          </section>
          <section className='section-4'>
            <div className="section-4-text-div d-flex">
              <div className="left-text col-6 d-flex">
                <h2 className='section-4-title col-6'>HOW WE BUILD <span className='section-4-subtitle mt-3'>WITH HYDRA VR?</span></h2>
                <img className='arrov-img' src={longarrov} />
              </div>
              <div className="right-text col-6">
                <p className='right-text1'>Vitae sapien pellentesque habitant morbi tristique senectus et netus et. Feugiat nibh sed pulvinar proin gravida hendrerit lectus. Mi sit amet mauris commodo quis imperdiet massa tincidunt nunc. Viverra aliquet eget sit amet tellus. Ornare lectus sit amet est placerat in. Lectus magna fringilla urna porttitor rhoncus vitae.</p>
              </div>
            </div>
            <div className="section-4-tuturial">
              <img className='vector img-fluid' src={vector} alt="Vector" />
              <div className="crcle-number d-flex justify-content-between">
                <div className='col-3'>
                  <div className="one d-flex justify-content-center align-items-center">
                    <img className='numbershadov' src={numbershadov} alt="Number Shadow" />
                    <img className='numbercrcle' src={numbercrcle} alt="Number Circle" />
                    <img className='number' src={one} alt="One" />
                  </div>
                  <div className="one-text d-flex">
                    <img className='smallarrov1' src={smalarrov} alt="Small Arrow" />
                    <h3 className='smalarrovtext col-8'>Interaction Design</h3>
                  </div>
                </div>

                <div className='col-3'>
                  <div className="one d-flex justify-content-center align-items-center">
                    <img className='numbershadov' src={numbershadov} alt="Number Shadow" />
                    <img className='numbercrcle' src={numbercrcle} alt="Number Circle" />
                    <img className='number' src={two} alt="Two" />
                  </div>
                  <div className="one-text d-flex">
                    <img className='smallarrov1' src={smalarrov} alt="Small Arrow" />
                    <h3 className='smalarrovtext col-8'>Interaction Design</h3>
                  </div>
                </div>
                <div className='col-3'>
                  <div className="one d-flex justify-content-center align-items-center">
                    <img className='numbershadov' src={numbershadov} alt="Number Shadow" />
                    <img className='numbercrcle' src={numbercrcle} alt="Number Circle" />
                    <img className='number' src={three} alt="Three" />
                  </div>
                  <div className="one-text d-flex">
                    <img className='smallarrov1' src={smalarrov} alt="Small Arrow" />
                    <h3 className='smalarrovtext col-8'>Interaction Design</h3>
                  </div>
                </div>
                <div className='col-3'>
                  <div className="one d-flex justify-content-center align-items-center">
                    <img className='numbershadov' src={numbershadov} alt="Number Shadow" />
                    <img className='numbercrcle' src={numbercrcle} alt="Number Circle" />
                    <img className='number' src={four} alt="Four" />
                  </div>
                  <div className="one-text d-flex">
                    <img className='smallarrov1' src={smalarrov} alt="Small Arrow" />
                    <h3 className='smalarrovtext col-8'>Interaction Design</h3>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      <div className='container d-none d-lg-block d-xl-none'>
        <div className="inner">
          <section className='section-3'>
            <div className="vrwomen">
              <img className='vrwomen-img vrwomen-img-laptop' src={vrwomen} />
              <h2 className='vrwomen-title laptop-title'>TECHNOLOGIES & HARDWARE</h2>
              <h2 className='vrwomen-subtitle laptop-subtitle'>USED BY HYDRA VR.</h2>
            </div>
            <div className="vrwomen-btn laptop-btn d-flex justify-content-center align-items-center">
              <img className='shadov' src={shadov} alt="Shadow" />
              <img className='crcle' src={crcle} alt="Circle" />
              <img className='arrov' src={arrov} alt="Arrow" />
            </div>
          </section>
          <section className='section-3br'>
            <div className="d-flex justify-content-between">
              <img className='unreal' src={unreal} alt="Unreal Engine" />
              <img className='unity' src={unity} alt="Unity" />
              <img className='oculos' src={oculos} alt="Oculus" />
              <img className='vive' src={vive} alt="HTC Vive" />
            </div>
          </section>
          <section className='section-4'>
            <div className="section-4-text-div d-flex">
              <div className="left-text col-6 d-flex">
                <h2 className='section-4-title col-8'>HOW WE BUILD <span className='section-4-subtitle mt-3'>WITH HYDRA VR?</span></h2>
              </div>
              <div className="right-text col-6">
                <p className='right-text1'>Vitae sapien pellentesque habitant morbi tristique senectus et netus et. Feugiat nibh sed pulvinar proin gravida hendrerit lectus. Mi sit amet mauris commodo quis imperdiet massa tincidunt nunc. Viverra aliquet eget sit amet tellus. Ornare lectus sit amet est placerat in. Lectus magna fringilla urna porttitor rhoncus vitae.</p>
              </div>
            </div>
            <div className="section-4-tuturial">
              <div className="crcle-number d-flex justify-content-between">
                <div className='col-3'>
                  <div className="one d-flex justify-content-center align-items-center">
                    <img className='numbershadov' src={numbershadov} alt="Number Shadow" />
                    <img className='numbercrcle' src={numbercrcle} alt="Number Circle" />
                    <img className='number' src={one} alt="One" />
                  </div>
                  <div className="one-text d-flex">
                    <img className='smallarrov2' src={smalarrov} alt="Small Arrow" />
                    <h3 className='smalarrovtext col-8'>Interaction Design</h3>
                  </div>
                </div>

                <div className='col-3'>
                  <div className="one d-flex justify-content-center align-items-center">
                    <img className='numbershadov' src={numbershadov} alt="Number Shadow" />
                    <img className='numbercrcle' src={numbercrcle} alt="Number Circle" />
                    <img className='number' src={two} alt="Two" />
                  </div>
                  <div className="one-text d-flex">
                    <img className='smallarrov2' src={smalarrov} alt="Small Arrow" />
                    <h3 className='smalarrovtext col-8'>Interaction Design</h3>
                  </div>
                </div>
                <div className='col-3'>
                  <div className="one d-flex justify-content-center align-items-center">
                    <img className='numbershadov' src={numbershadov} alt="Number Shadow" />
                    <img className='numbercrcle' src={numbercrcle} alt="Number Circle" />
                    <img className='number' src={three} alt="Three" />
                  </div>
                  <div className="one-text d-flex">
                    <img className='smallarrov2' src={smalarrov} alt="Small Arrow" />
                    <h3 className='smalarrovtext col-8'>Interaction Design</h3>
                  </div>
                </div>
                
              </div>
            </div>
          </section>
        </div>
      </div>
      <div className='container d-none d-md-block d-lg-none'>
        <div className="inner">
          <section className='section-3'>
            <div className="vrwomen">
              <img className='vrwomen-img vrwomen-img-planshet' src={vrwomen} />
              <h2 className='vrwomen-title vrwomen-img-planshet-title '>TECHNOLOGIES & HARDWARE</h2>
              <h2 className='vrwomen-subtitle vrwomen-img-planshet-subtitle'>USED BY HYDRA VR.</h2>
            </div>
          </section>
          <section className='section-3br'>



            <div id="carouselExample" className="carousel slide">
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img src={unreal} className="d-block w-100" />
                </div>
                <div className="carousel-item">
                  <img src={unity} className="d-block w-100" />
                </div>
                <div class="carousel-item">
                  <img src={oculos} class="d-block w-100" />
                </div>
                <div class="carousel-item">
                  <img src={vive} class="d-block w-100" />
                </div>
              </div>
              <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>



          </section>
          <section className='section-4'>
            <div className="left-text">
              <h2 className='section-4-title '>HOW WE BUILD </h2>
              <h2 className='section-4-subtitle mt-3'>WITH HYDRA VR?</h2>
            </div>
            <div className="section-4-tuturial">


              <div id="carouselExampleCaptions" class="carousel slide">

                <div class="carousel-indicators">
                  <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" class="active"></button>
                  <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1"></button>
                  <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2"></button>
                  <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="3"></button>
                </div>

                <div class="carousel-inner">


                  <div className="carousel-item active">
                    <img src={coruselimg1} className="d-block w-100" alt="First slide" />
                    <div className="carousel-caption d-none d-md-block">
                      <h5 className='smalarrovtext'>3D Conception <br />& Design</h5>
                    </div>
                  </div>


                  <div className="carousel-item">
                    <img src={coruselimg2} className="d-block w-100" alt="Second slide" />
                    <div className="carousel-caption d-none d-md-block">
                      <h5 className='smalarrovtext'>Interaction<br />Design</h5>
                    </div>
                  </div>


                  <div className="carousel-item">
                    <img src={coruselimg3} className="d-block w-100" alt="Third slide" />
                    <div className="carousel-caption d-none d-md-block">
                      <h5 className='smalarrovtext'>VR World <br />User Testing</h5>

                    </div>
                  </div>


                  <div className="carousel-item">
                    <img src={coruselimg4} className="d-block w-100" alt="Fourth slide" />
                    <div className="carousel-caption d-none d-md-block">
                      <h5 className='smalarrovtext'>Hydra VR <br />Deploy</h5>

                    </div>
                  </div>

                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon"></span>
                </button>

                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                  <span className="carousel-control-next-icon"></span>
                </button>

              </div>





            </div>
          </section>
        </div>
      </div>
      <div className='container d-block d-md-none'>
        <div className="inner">
          <section className='section-3'>
            <div className="vrwomen">
              <img className='vrwomen-img vrwomen-img-tlefon' src={maskgruup} />
              <h2 className='vrwomen-title vrwomen-img-tlefon-title'>TECHNOLOGIES & HARDWARE</h2>
              <h2 className='vrwomen-subtitle vrwomen-img-tlefon-subtitle'>USED BY HYDRA VR.</h2>
            </div>
          </section>
          <section className='section-3br'>



            <div id="carouselExample100" className="carousel slide">
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img src={unreal} className="d-block w-100" />
                </div>
                <div className="carousel-item">
                  <img src={unity} className="d-block w-100" />
                </div>
                <div className="carousel-item">
                  <img src={oculos} className="d-block w-100" />
                </div>
                <div className="carousel-item">
                  <img src={vive} className="d-block w-100" />
                </div>
              </div>
              <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample100" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#carouselExample100" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </section>
          <section className='section-4'>
            <div className="left-text">
              <h2 className='section-4-title '>HOW WE BUILD </h2>
              <h2 className='section-4-subtitle mt-3'>WITH HYDRA VR?</h2>
            </div>
            <div className="section-4-tuturial">
              <div id="carouselExampleCaptions100" className="carousel slide">
                <div className="carousel-indicators">
                  <button type="button" data-bs-target="#carouselExampleCaptions100" data-bs-slide-to="0" className="active"></button>
                  <button type="button" data-bs-target="#carouselExampleCaptions100" data-bs-slide-to="1"></button>
                  <button type="button" data-bs-target="#carouselExampleCaptions100" data-bs-slide-to="2"></button>
                  <button type="button" data-bs-target="#carouselExampleCaptions100" data-bs-slide-to="3"></button>
                </div>
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <img src={coruselimg1} className="d-block w-100" alt="First slide" />
                    <div className="carousel-caption ">
                      <h5 className='smalarrovtext'>3D Conception <br />& Design</h5>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <img src={coruselimg2} className="d-block w-100" alt="Second slide" />
                    <div className="carousel-caption ">
                      <h5 className='smalarrovtext'>Interaction<br />Design</h5>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <img src={coruselimg3} className="d-block w-100" alt="Third slide" />
                    <div className="carousel-caption d-none d-md-block">
                      <h5 className='smalarrovtext'>VR World <br />User Testing</h5>
                    </div>
                  </div>
                  <div className="carousel-item">
                    <img src={coruselimg4} className="d-block w-100" alt="Fourth slide" />
                    <div className="carousel-caption ">
                      <h5 className='smalarrovtext'>Hydra VR <br />Deploy</h5>
                    </div>
                  </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions100" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions100" data-bs-slide="next">
                  <span className="carousel-control-next-icon"></span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default index;