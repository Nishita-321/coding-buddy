function About() {

    return (
        <div className="page-container">
            <div className="page-card">

                <div className="page-header">
                    <span className="page-icon">💡</span>
                    <h1>About Coding Buddy</h1>
                </div>

                <p className="page-subtitle">
                    Your AI-powered companion for writing better code.
                </p>

                <div className="about-section">
                    <h2>What is Coding Buddy?</h2>
                    <p>
                        Coding Buddy is a free, open-source tool that helps developers
                        analyze their code using Google's <strong>Gemini AI</strong>. Whether
                        you're a beginner learning to code or an experienced developer looking
                        for a quick review — just paste your code, pick a language, and hit Analyze.
                    </p>
                </div>

                <div className="about-section">
                    <h2>What can it do?</h2>
                    <div className="feature-grid">
                        <div className="feature-item">
                            <span className="feature-emoji">🔍</span>
                            <h3>Bug Detection</h3>
                            <p>Finds errors, bugs, and bad practices in your code instantly.</p>
                        </div>
                        <div className="feature-item">
                            <span className="feature-emoji">💡</span>
                            <h3>Smart Suggestions</h3>
                            <p>Get optimization tips and best-practice recommendations.</p>
                        </div>
                        <div className="feature-item">
                            <span className="feature-emoji">🛠️</span>
                            <h3>Code Fixes</h3>
                            <p>Receive corrected versions of your code with explanations.</p>
                        </div>
                        <div className="feature-item">
                            <span className="feature-emoji">🌐</span>
                            <h3>Multi-Language</h3>
                            <p>Supports JavaScript, Python, C++, Java, HTML, CSS & more.</p>
                        </div>
                    </div>
                </div>

                <div className="about-section">
                    <h2>Built With</h2>
                    <div className="tech-tags">
                        <span className="tech-tag">React</span>
                        <span className="tech-tag">Vite</span>
                        <span className="tech-tag">CodeMirror</span>
                        <span className="tech-tag">Gemini AI</span>
                        <span className="tech-tag">CSS</span>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default About
