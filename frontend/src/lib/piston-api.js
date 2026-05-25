const JUDGE0_API =
    "http://13.201.26.250:2358/submissions?base64_encoded=false&wait=true"

const Language_Map = {
    javascript: 63,
    python: 71,
    java: 62
}

export async function executeCode(language, code) {
    try {
        const languageId = Language_Map[language]

        const response = await fetch(JUDGE0_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                source_code: code,
                language_id: languageId
            })
        })

        const data = await response.json()

        console.log(data)

        if (data.stderr) {
            return {
                success: false,
                error: data.stderr
            }
        }

        return {
            success: true,
            output: data.stdout || "No Output"
        }

    } catch (error) {
        return {
            success: false,
            error: error.message
        }
    }
}