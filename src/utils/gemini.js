const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export async function analyzeWithGemini(code, language) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

    const prompt = `You are an expert code reviewer and programming mentor. Analyze the following ${language || "code"} and provide:

1. **Summary** – What does this code do?
2. **Issues & Bugs** – Any errors, bugs, or bad practices found.
3. **Suggestions** – How to improve or optimize the code.
4. **Corrected Code** – If there are issues, provide the fixed version.

Keep the response very short, clear, concise, and beginner-friendly.

Code:
\`\`\`${language}
${code}
\`\`\``;

    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
        }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || "Failed to get response from Gemini");
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response received.";
}
