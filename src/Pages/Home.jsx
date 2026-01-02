import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home">

            <section>
                <div className="hero">
                    <h1>Welcome to ReactMaster</h1>
                    <p>
                        Learn React the smart way — with simple lessons, interactive examples, and projects that help you grow from beginner to confident developer.
                    </p>
                </div>
            </section>

            <section className="features">
                <div className="aaa">
                <h2>What can you learn here?</h2>
                </div>
                <div className="features-list">
                    
<Link to={`/details/React JS`} className="card">
    <h3>Start Your React Journey</h3>
    <p>Beginner-friendly lessons to help you understand every concept.</p>
    <button className="enroll-btn">Enroll Now</button>
</Link>

                    <Link to={`/details/Javascript`} className="card">
    <h3>Build Real-World React Projects</h3>
    <p>Learn by creating apps you can actually use and showcase.</p>
    <button className="enroll-btn">Enroll Now</button>
</Link>

<Link to={`/details/HTML & CSS`} className="card">
    <h3>Learn React the Easy Way</h3>
    <p>Build powerful user interfaces one step at a time.</p>
    <button className="enroll-btn">Enroll Now</button>
</Link>


<Link to={`/details/Node JS`} className="card">
    <h3>Understand Components Clearly</h3>
    <p>Master the building blocks of every React application.</p>
    <button className="enroll-btn">Enroll Now</button>
</Link>

<Link to={`/details/Frontend Mastery`} className="card">
    <h3>Learn React with Interactive Examples</h3>
    <p>Practice coding as you learn each concept.</p>
    <button className="enroll-btn">Enroll Now</button>
</Link>

                </div>
            </section>

        </div>
    );
}

export default Home;
