import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

function OutputPanel({ output, loading, error }) {

    return (
        <div className="rightBox">
            <div className="outputTitle">
                AI Analysis
            </div>

            <div className={`console ${output ? "has-content" : ""}`}>
                {loading ? (
                    <div className="loading">
                        <div className="spinner"></div>
                        <p>Gemini is analyzing your code...</p>
                    </div>
                ) : error ? (
                    <div className="error-msg">{error}</div>
                ) : output ? (
                    <div className="result-content">
                        <Markdown remarkPlugins={[remarkGfm]}>{output}</Markdown>
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-state-icon">🤖</div>
                        <p>Paste your code on the left and hit<br /><strong>"Analyze with AI"</strong> to get started</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default OutputPanel
