import React from 'react'
import './spinner.css';

export const Spinner = () => {
    return (
        <div className='spinner-content'>
            <div aria-label="Hámster corriendo en una rueda" role="img" className="wheel-and-hamster">
                <div className="wheel"></div>
                <div className="hamster">
                    <div className="hamster__body">
                        <div className="hamster__head">
                            <div className="hamster__ear"></div>
                            <div className="hamster__eye"></div>
                            <div className="hamster__nose"></div>
                        </div>
                        <div className="hamster__limb hamster__limb--fr"></div>
                        <div className="hamster__limb hamster__limb--fl"></div>
                        <div className="hamster__limb hamster__limb--br"></div>
                        <div className="hamster__limb hamster__limb--bl"></div>
                        <div className="hamster__tail"></div>
                    </div>
                </div>
                <div className="spoke"></div>
            </div>
            <br />
            <ul>
                <li>
                    <div className="loader">
                        <div className="child"></div>
                    </div>
                </li>
                <li>
                    <div className="text"></div>
                </li>
            </ul>
        </div>
    )
}
