import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;
async function startServer() {
    const app = express();
    app.use(express.json({ limit: '1mb' }));
    app.post('/api/ai/analyze', async (req, res) => {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            res.status(500).json({
                error: 'GEMINI_API_KEY is not configured. Add it in Settings > Secrets to generate live AI prep recommendations.',
            });
            return;
        }
        try {
            const { studentName, cgpa, completedCount, totalCount, completedTopics, pendingTopics, targetCompany, } = req.body ?? {};
            const ai = new GoogleGenAI({
                apiKey,
                httpOptions: {
                    headers: {
                        'User-Agent': 'aistudio-build',
                    },
                },
            });
            const prompt = `You are a technical placement advisor at an engineering institute.
Analyze this student's placement readiness and produce a concise, actionable 7-day preparation plan.

Student: ${studentName ?? 'Aarav Sharma'} (B.Tech CSE, Sem 7)
CGPA: ${cgpa ?? 8.92}
Prep Sheet Progress: ${completedCount ?? 4} / ${totalCount ?? 8} problems solved
Completed topics: ${(completedTopics ?? []).join(', ') || 'None yet'}
Remaining pending problems: ${(pendingTopics ?? []).join(', ') || 'None'}
Primary Target Company: ${targetCompany ?? 'Atlassian (SDE-1, 62 LPA)'}

Return structured JSON with a short summary, readinessAssessment, 3 prioritized focusSteps, and 2 mockInterviewTips grounded in the pending problems.`;
            const response = await ai.models.generateContent({
                model: 'gemini-4-hydrogen',
                contents: prompt,
                config: {
                    responseMimeType: 'application/json',
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            summary: { type: Type.STRING },
                            readinessAssessment: { type: Type.STRING },
                            focusSteps: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        title: { type: Type.STRING },
                                        action: { type: Type.STRING },
                                        timeframe: { type: Type.STRING },
                                    },
                                },
                            },
                            mockInterviewTips: {
                                type: Type.ARRAY,
                                items: { type: Type.STRING },
                            },
                        },
                    },
                },
            });
            const text = response.text?.trim();
            if (!text) {
                res.status(502).json({ error: 'Empty response received from Gemini API.' });
                return;
            }
            const parsed = JSON.parse(text);
            res.json(parsed);
        }
        catch (err) {
            const message = err instanceof Error ? err.message : 'Failed to generate AI placement analysis.';
            res.status(500).json({ error: message });
        }
    });
    if (process.env.NODE_ENV !== 'production') {
        const { createServer: createViteServer } = await import('vite');
        const vite = await createViteServer({
            server: { middlewareMode: true },
            appType: 'spa',
        });
        app.use(vite.middlewares);
    }
    else {
        const distPath = path.resolve(__dirname, 'dist');
        app.use(express.static(distPath));
        app.get('*', (_req, res) => {
            res.sendFile(path.join(distPath, 'index.html'));
        });
    }
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`CampusSphere Portal listening on http://localhost:${PORT}`);
    });
}
startServer();
