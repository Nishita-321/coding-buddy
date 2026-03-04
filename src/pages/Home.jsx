import { useState } from "react";
import CodeEditor from "../components/CodeEditor";
import OutputPanel from "../components/OutputPanel";
import { analyzeWithGemini } from "../utils/gemini";

function Home() {
    const [code, setCode] = useState("");
    const [language, setLanguage] = useState("");
    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleAnalyze = async () => {
        if (!code.trim()) {
            setError("Please paste some code before analyzing!");
            return;
        }

        setError("");
        setOutput("");
        setLoading(true);

        try {
            const result = await analyzeWithGemini(code, language);
            setOutput(result);
        } catch (err) {
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setCode("");
        setLanguage("");
        setOutput("");
        setError("");
    };

    return (
        <div className="container">
            <CodeEditor
                code={code}
                setCode={setCode}
                language={language}
                setLanguage={setLanguage}
                onAnalyze={handleAnalyze}
                onClear={handleClear}
                loading={loading}
            />

            <OutputPanel
                output={output}
                loading={loading}
                error={error}
            />
        </div>
    )
}

export default Home
