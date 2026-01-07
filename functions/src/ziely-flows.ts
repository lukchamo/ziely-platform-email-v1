import { genkit, z } from "genkit";
import { googleAI } from "@genkit-ai/google-genai";
import * as dotenv from "dotenv";

dotenv.config();
dotenv.config({ path: ".env.local" });

const ai = genkit({
    plugins: [googleAI()],
});

// 1. Intent Classification Flow
export const intentClassificationFlow = ai.defineFlow({
    name: "intentClassificationFlow",
    inputSchema: z.object({
        message: z.string().describe("The user's initial message or request."),
    }),
    outputSchema: z.object({
        type: z.enum(["bug", "feature", "change_request", "other"]).describe("The classification of the user's intent."),
        confidence: z.number().describe("Confidence score between 0 and 1."),
        reasoning: z.string().describe("Brief explanation of why this classification was chosen."),
    }),
}, async (input) => {
    const prompt = `
    You are Ziely, an AI Product Manager. Analyze the following user request and classify it into one of these categories:
    - 'bug': Reporting an error, failure, or unexpected specific behavior in existing software.
    - 'feature': Requesting a new functionality, module, or capability that does not exist.
    - 'change_request': Requesting a modification to an existing feature (not a bug, but a change in requirements).
    - 'other': Anything that doesn't fit the above (e.g., greetings, questions about the weather).

    User Request: "${input.message}"
    
    Provide your classification with a confidence score and reasoning.
  `;

    const { output } = await ai.generate({
        model: googleAI.model("gemini-1.5-flash"),
        prompt: prompt,
        output: {
            schema: z.object({
                type: z.enum(["bug", "feature", "change_request", "other"]),
                confidence: z.number(),
                reasoning: z.string(),
            })
        }
    });

    if (!output) {
        throw new Error("Failed to generate classification");
    }

    return output;
});

// 2. Interview Flow (Single Turn)
const MessageSchema = z.object({
    role: z.enum(["user", "model", "system"]),
    content: z.string(),
});

export const interviewFlow = ai.defineFlow({
    name: "interviewFlow",
    inputSchema: z.object({
        history: z.array(MessageSchema).describe("Conversation history including the initial request."),
        intent: z.string().describe("The classified intent (bug, feature, etc)."),
    }),
    outputSchema: z.object({
        nextQuestion: z.string().optional().describe("The next question to ask the user. Null if no more questions are needed."),
        isComplete: z.boolean().describe("True if we have enough information to generate a PRD/Ticket."),
    }),
}, async (input) => {
    const prompt = `
    You are Ziely, an expert Technical Product Manager. You are interviewing a non-technical stakeholder to gather requirements for a software project.
    
    Current Intent: ${input.intent}
    
    Goal: Gather specific details based on the intent.
    - If Bug: Steps to reproduce, environment, expected vs actual behavior, screenshots (if mentioned).
    - If Feature: User story (who, what, why), acceptance criteria, business value.
    - If Change: Reference to original ticket, specific change detail.
    
    Constraints:
    - Ask only ONE clear question at a time.
    - Do not overwhelm the user.
    - If you have enough information to create a solid technical spec (PRD), set isComplete to true and return no nextQuestion.
    - A typical interview should be 3-5 turns max.
    
    Review the history below and decide the next step.
  `;

    // Convert history to compatible format if needed by the model directly, 
    // but here we just pass it as context in the prompt or use history property if supported.
    // For simplicity in this prompt-based approach:
    const historyText = input.history.map(m => `${m.role}: ${m.content}`).join("\n");

    const { output } = await ai.generate({
        model: googleAI.model("gemini-1.5-flash"), // Flash is good for fast conversational turns
        prompt: `${prompt}\n\nConversation History:\n${historyText}`,
        output: {
            schema: z.object({
                nextQuestion: z.string().optional(),
                isComplete: z.boolean(),
            })
        }
    });

    if (!output) {
        throw new Error("Failed to generate interview step");
    }

    return output;
});

// 3. The Critic Flow
export const criticFlow = ai.defineFlow({
    name: "criticFlow",
    inputSchema: z.object({
        gatheredInformation: z.string().describe("Summary or raw history of what has been gathered."),
        proposedPrd: z.string().describe("The initial draft of the PRD or spec."),
    }),
    outputSchema: z.object({
        critique: z.string().describe("Constructive feedback, pointing out missing edge cases, security concerns, or logical gaps."),
        valid: z.boolean().describe("True if the PRD is good enough to be finalized."),
    }),
}, async (input) => {
    const prompt = `
    You are 'The Critic', a senior software architect known for spotting edge cases and missing requirements.
    
    Review the following proposed PRD against the gathered information.
    
    Gathered Info:
    ${input.gatheredInformation}
    
    Proposed PRD:
    ${input.proposedPrd}
    
    Identify logical gaps (e.g., "User asked for Login but didn't specify strict or loose password requirements", "No error handling defined for X").
    If the PRD is solid (80% complete), mark it as valid.
  `;

    const { output } = await ai.generate({
        model: googleAI.model("gemini-1.5-pro"), // Pro for deeper reasoning
        prompt: prompt,
        output: {
            schema: z.object({
                critique: z.string(),
                valid: z.boolean(),
            })
        }
    });

    if (!output) {
        throw new Error("Failed to generate critique");
    }

    return output;
});

// 4. The Architect Flow
export const architectFlow = ai.defineFlow({
    name: "architectFlow",
    inputSchema: z.object({
        history: z.array(MessageSchema),
        intent: z.string(),
    }),
    outputSchema: z.string().describe("The generated PRD in Markdown format."),
}, async (input) => {
    const historyText = input.history.map(m => `${m.role}: ${m.content}`).join("\n");

    const prompt = `
    You are 'The Architect'. Transform the following conversation into a professional Product Requirements Document (PRD) in Markdown.
    
    Intent: ${input.intent}
    
    Conversation:
    ${historyText}
    
    The PRD must include:
    1. Title (Generated based on content)
    2. Executive Summary
    3. User Stories (As a [role], I want [action], so that [benefit])
    4. Acceptance Criteria (Checklist)
    5. Suggested Tech Stack (Assuming Node.js/React/Firebase unless specified otherwise)
    6. Estimated Effort (T-Shirt Sizing: S, M, L, XL) with reasoning.
    
    Output pure Markdown.
  `;

    const { text } = await ai.generate({
        model: googleAI.model("gemini-1.5-pro"),
        prompt: prompt,
    });

    return text;
});
