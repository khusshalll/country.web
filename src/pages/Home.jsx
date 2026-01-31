import About from "./About";
import SplashCursor from '../Components/SplashCursor'



function Home (){
    return (
            <>
            <SplashCursor />
           
        <main className="hero-section main flex">
            <div className="container grid grid-two-cols "></div>
            <div className="hero-content">
                <h1 className="heading-xl">Find Any Country in Seconds</h1>
                <p className="paragraph"> Ready to learn something new? Use our search to explore fascinating world facts and interactive map locations. Discover everything from a country's official languages to its unique environmental and cultural heritage.</p>
                <button>read-more</button>
            </div>
            <div className="hero-image">
                <img src="/world.png" alt="image" className="banner-image" />

            </div>
            <div className="container grid grid-two-cols "></div>
           
        </main>
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />

        <About/>
        </>
        
    );
}
export default Home