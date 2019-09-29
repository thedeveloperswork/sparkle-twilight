import React from 'react'

const Presentation = props =>(
    <footer className="page-footer justify-content-center bg-dark navbar-dark font-small sticky-bottom pagination-centered" style={{backgroundColor:"#814C94"}}>
        {/* <div className="container">
            <div className="row text-center">
                <div className="footer-copyright container text-white">
                    <img alt="logo" src="https://firebasestorage.googleapis.com/v0/b/sparkle-twilight.appspot.com/o/IMAGES%2FLogoMakr_7b6EzY.png?alt=media&token=ab962ee2-548c-4c2f-8512-ddfd2d43663f"/>
                    <p>Give a spark to your beauty</p>
                </div>
            </div>
        </div> */}
        <h2 className="footer-copyright container text-center text-white py-3" style={{marginBlockEnd:"0"}}>
            <div className="row">
                <a className="col text-white" href="https://developerswork.online" target="_blank" rel="noopener noreferrer">
                    <img src="https://i0.wp.com/developerswork.online/wp-content/uploads/2019/03/DESIGNS-Copy.png" style={{maxWidth:'100%'}} alt="developers@work"/>
                </a>
            </div>
        </h2>
    </footer>
)

export default Presentation