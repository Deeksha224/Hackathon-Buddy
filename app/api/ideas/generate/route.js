import { generateText } from "ai"

export async function POST(request) {
  try {
    const { category, difficulty, theme } = await request.json()

    const prompt = `Generate a creative and innovative hackathon project idea with the following parameters:
- Category: ${category}
- Difficulty Level: ${difficulty}
- Theme: ${theme}

Please provide:
1. Project Name (catchy and memorable)
2. Description (2-3 sentences explaining what it does)
3. Key Features (3-4 bullet points)
4. Tech Stack (recommended technologies)
5. Why it's cool (1-2 sentences on impact/innovation)

Format the response as JSON with these exact keys: name, description, features, techStack, whyItsCool`

    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      prompt,
    })

    // Parse the response
    const idea = JSON.parse(text)

    return Response.json({
      success: true,
      idea: {
        id: Math.random().toString(36).substr(2, 9),
        ...idea,
        category,
        difficulty,
        theme,
        createdAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error("Error generating idea:", error)
    return Response.json(
      {
        success: false,
        error: "Failed to generate idea. Please try again.",
      },
      { status: 500 },
    )
  }
}
