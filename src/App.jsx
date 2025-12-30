import { FaAngleLeft } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";
import matchaImage from "./assets/matcha-milk-slush.png";
import brownSugarImage from "./assets/creme-brulee-brown-sugar-milk-tea.png";
import strawBerryImage from "./assets/creme-brulee-strawberry-milktea.png";
import blackTeaImage from "./assets/milk-foam-black-tea.png";
import gongchaLogo from "./assets/gongcha-logo.png";
import { useState, useEffect } from "react";
import { clsx } from "clsx";

export function App () {
  const [transitionState, setTransitionState] = useState("next");
  const [currentActiveItem, setCurrentActiveItem] = useState(0);

  // Derived state
  let currentOther1Item;
  let currentOther2Item;
  if (transitionState === "next") {
    currentOther1Item = currentActiveItem - 1 >= 0 ? currentActiveItem - 1 : 3;
    currentOther2Item = currentActiveItem + 1 <= 3 ? currentActiveItem + 1 : 0;
  } else if (transitionState === "prev") {
    currentOther1Item = currentActiveItem + 1 <= 3 ? currentActiveItem + 1 : currentActiveItem - 3;
    currentOther2Item = currentActiveItem + 2 <= 3 ? currentActiveItem + 2 : currentActiveItem - 2;
  };

  useEffect(() => {
    const interval = setInterval(() => {
        handleRightClick();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentActiveItem]);

  const adjustClass = (index) => {
    return clsx({
      "item": true,
      "other-1": currentOther1Item === index,
      "other-2": currentOther2Item === index,
      "active": currentActiveItem === index,
    })
  };

  const handleRightClick = () => {
    setTransitionState("next");
    setCurrentActiveItem(prev => prev + 1 <= 3 ? prev + 1 : 0);
  };

  const handleLeftClick = () => {
    setTransitionState("prev");
    setCurrentActiveItem(prev => prev - 1 >= 0 ? prev - 1 : 3);
  };

  return (
    <section class = "slider-page">
      <header>
        <div className="logo-container"><img src={gongchaLogo} alt="gongcha logo" /></div>
        <nav>
          <a href="">Coffee</a>
          <a href="">Menu</a>
          <a href="">About</a>
        </nav>
      </header>

      <div className= {clsx("slider", transitionState)}>
        <div className="list">
          <article className = {adjustClass(0)}>
            <div className="maincontent" style = {{backgroundColor: "rgba(152, 214, 129, 1)"}}>
              <h1>Matcha Milk Slush</h1>
              <h2>$ 20</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              <button>Add to cart</button>
            </div>
            <figure className="image" key={`slide-0-${currentActiveItem}`}>
              <img src={matchaImage} alt="matcha tea `iamge" />
              <figcaption>Matcha Milk Slush</figcaption>
            </figure>
          </article>

          <article className = {adjustClass(1)}>
            <div className="maincontent" style = {{backgroundColor: "rgba(160, 116, 53, 1)"}}>
              <h1>Creme Brulee Brown Sugar Milk Tea</h1>
              <h2>$ 15</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              <button>Add to cart</button>
            </div>
            <figure className="image" key={`slide-1-${currentActiveItem}`}>
              <img src={brownSugarImage} alt="brown sugar boba image" />
              <figcaption>Creme Brulee Brown Sugar Milk Tea</figcaption>
            </figure>
          </article>

          <article className = {adjustClass(2)}>
            <div className="maincontent" style = {{backgroundColor: "rgb(243, 188, 242)"}}>
              <h1>Creme Brulee Strawberry Milktea</h1>
              <h2>$ 20</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              <button>Add to cart</button>
            </div>
            <figure className="image" key={`slide-2-${currentActiveItem}`}>
              <img src={strawBerryImage} alt="straw berry boba image" />
              <figcaption>Creme Brulee Strawberry Milktea</figcaption>
            </figure>
          </article>

          <article className = {adjustClass(3)}>
            <div className="maincontent" style = {{backgroundColor: "white"}}>
              <h1>Milk Foam Black Tea</h1>
              <h2>$ 20</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              <button>Add to cart</button>
            </div>
            <figure className="image" key={`slide-3-${currentActiveItem}`}>
              <img src={blackTeaImage} alt="black coffee image" />
              <figcaption>Milk Foam Black Tea</figcaption>
            </figure>
          </article>
        </div>

        <div className="buttons">
          <button className = "previous-button" onClick = {handleLeftClick}><FaAngleLeft /></button>
          <button className = "next-button" onClick = {handleRightClick}><FaAngleRight /></button>
        </div>
      </div>
    </section>
  )
}