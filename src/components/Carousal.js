import React from 'react';

export default function Carousal() {
    return (
        <>
            <div>
                <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner" id='carousel'>
                        <div className="carousel-item active">
                            <img src="https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg" className="d-block w-100" alt="Burger" style={{ filter: "brightness(30%)" }} />
                            <div className="carousel-caption" style={{ position: 'absolute', top: '10%', left: '60%', transform: 'translateX(-50%)', width: '80%', textAlign: 'center' }}>
                                <form className="d-flex" role="search">
                                    <input className="form-control me-1" type="search" placeholder="Search" aria-label="Search" style={{ width: '70%' }} />
                                    <button className="btn btn-outline-success" type="submit">Search</button>
                                </form>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <img src="https://images8.alphacoders.com/369/369063.jpg" className="d-block w-100" alt="Pizza" style={{ filter: "brightness(30%)" }} />
                            <div className="carousel-caption" style={{ position: 'absolute', top: '10%', left: '60%', transform: 'translateX(-50%)', width: '80%', textAlign: 'center' }}>
                                <form className="d-flex" role="search">
                                    <input className="form-control me-1" type="search" placeholder="Search" aria-label="Search" style={{ width: '70%' }} />
                                    <button className="btn btn-outline-success" type="submit">Search</button>
                                </form>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <img src="https://png.pngtree.com/background/20230607/original/pngtree-grill-full-of-barbecued-chicken-picture-image_2902800.jpg" className="d-block w-100" alt="Barbeque" style={{ filter: "brightness(30%)" }} />
                            <div className="carousel-caption" style={{ position: 'absolute', top: '10%', left: '60%', transform: 'translateX(-50%)', width: '80%', textAlign: 'center' }}>
                                <form className="d-flex" role="search">
                                    <input className="form-control me-1" type="search" placeholder="Search" aria-label="Search" style={{ width: '70%' }} />
                                    <button className="btn btn-outline-success" type="submit">Search</button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </div>
        </>
    );
}
