import About from "./About";


function Home (){
    return (
            <>
        <main className="hero-section main flex">
            <div className="container grid grid-two-cols "></div>
            <div className="hero-content">
                <h1 className="heading-xl">heading lorem</h1>
                <p className="paragraph">paragaph Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam repellat id cumque, aut excepturi voluptates enim. Tempora pariatur fugiat nesciunt officia sint quo fugit. Aliquam sapiente sed tempora ut doloribus!</p>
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