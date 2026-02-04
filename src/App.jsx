import Cars from "./modules/Cars/Cars";
import Community from "./modules/community/community";
import Header from "./modules/header/header";
import Hero from "./modules/hero/hero";



function App() {
    return (<>
    <Header />
    <main>
    <Hero/>
    <Cars/>
    <Community/>
    </main>
    </>
    )
}

export default App;