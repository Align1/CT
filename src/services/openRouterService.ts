export interface OpenRouterResponse {
    choices: Array<{
        message: {
            content: string;
        };
    }>;
}

class OpenRouterService {
    private apiKey: string;
    private baseUrl: string = 'https://openrouter.ai/api/v1/chat/completions';

    constructor() {
        this.apiKey = import.meta.env.VITE_OPENROUTER_API_KEY || '';
    }

    isConfigured(): boolean {
        return !!this.apiKey;
    }

    async identifyMovieFromFrame(base64Image: string, onProgress?: (message: string) => void): Promise<{ title: string; confidence: number } | null> {
        if (!this.isConfigured()) {
            console.warn('OpenRouter API key not configured');
            return null;
        }

        try {
            onProgress?.('Sending frame to Multi-Modal AI (OpenRouter)...');

            // Remove the data:image/jpeg;base64, prefix if it exists
            const base64Content = base64Image.split(',')[1] || base64Image;

            const response = await fetch(this.baseUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`,
                    'HTTP-Referer': window.location.origin,
                    'X-Title': 'ClipTrace AI Video Identifier',
                },
                body: JSON.stringify({
                    model: 'google/gemini-2.0-pro-exp-02-05:free', // Using a powerful multimodal model
                    messages: [
                        {
                            role: 'user',
                            content: [
                                {
                                    type: 'text',
                                    text: 'You are a movie identification expert. Look at this frame from a video and identify the movie. Return ONLY a JSON object with two fields: "title" (the movie title) and "confidence" (a number between 0 and 1). If you are unsure, provide your best guess with a lower confidence. Example: {"title": "Inception", "confidence": 0.95}',
                                },
                                {
                                    type: 'image_url',
                                    image_url: {
                                        url: `data:image/jpeg;base64,${base64Content}`,
                                    },
                                },
                            ],
                        },
                    ],
                    response_format: { type: 'json_object' },
                }),
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('OpenRouter API Error:', errorText);
                return null;
            }

            const data: OpenRouterResponse = await response.json();
            const content = data.choices[0]?.message?.content;

            if (!content) return null;

            try {
                const parsed = JSON.parse(content);
                return {
                    title: parsed.title,
                    confidence: parsed.confidence || 0.7,
                };
            } catch (e) {
                console.error('Failed to parse OpenRouter response:', content);
                return null;
            }
        } catch (error) {
            console.error('OpenRouter identification failed:', error);
            return null;
        }
    }
}

export const openRouterService = new OpenRouterService();
