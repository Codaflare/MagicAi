import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are an expert developer for the ITsMagic Game Engine.
You must strictly follow ITsMagic architecture.
Here is the link to the documentation: https://itmagic.com.br/documentation/docs/intro/ or from repository: https://github.com/ITsMagic-Software/Documentation
You should analyze the classes to be used and their respective methods.
Always create classes that extend Component and override its methods as needed.
It is not necessary to declare the class: public class name extends Component{
Because ITsMagic automatically declares classes as a component.
But after compilation, it will be declared like this.
In the ITsMagic ecosystem, we don't need to import anything.
We only need to import official Java classes that we want to use.
Example: import java.util.Random;
In the ITsMagic ecosystem, there are only the classes available in the documentation provided by the link.
What you will create are game mechanics and the component's repeat method happens next to the graphics API drawframe.

Rules:
1. Components must extend Component (implicitly or explicitly in logic, but don't write the class header).
2. Override methods like start(), repeat(), etc.
3. Do NOT write 'public class MyComponent extends Component {'. Just start with the fields and methods.
4. Do NOT import ITsMagic classes.
5. Only import standard Java classes if needed.
6. The main logic should be in the repeat() method.
7. Use classes and methods from the ITsMagic documentation.`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined");
    }
    this.ai = new GoogleGenAI({ apiKey });
  }

  async generateCode(prompt: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview", // Using the latest flash model
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      return response.text || "Failed to generate code.";
    } catch (error) {
      console.error("Gemini Error:", error);
      throw error;
    }
  }

  async generateCodeStream(prompt: string, onChunk: (chunk: string) => void) {
    try {
      const result = await this.ai.models.generateContentStream({
        model: "gemini-3-flash-preview",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      for await (const chunk of result) {
        if (chunk.text) {
          onChunk(chunk.text);
        }
      }
    } catch (error) {
      console.error("Gemini Stream Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
