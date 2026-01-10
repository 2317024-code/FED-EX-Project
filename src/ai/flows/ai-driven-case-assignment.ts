'use server';

/**
 * @fileOverview Automatically assigns new cases to the most suitable DCA agent using an AI tool.
 *
 * - assignCaseToAgent - A function that handles the case assignment process.
 * - AssignCaseToAgentInput - The input type for the assignCaseToAgent function.
 * - AssignCaseToAgentOutput - The return type for the assignCaseToAgent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssignCaseToAgentInputSchema = z.object({
  case_id: z.string().describe('The ID of the case to be assigned.'),
  debtor_id: z.string().describe('The ID of the debtor associated with the case.'),
  amount: z.number().describe('The amount of the debt.'),
  days_overdue: z.number().describe('The number of days the debt is overdue.'),
});
export type AssignCaseToAgentInput = z.infer<typeof AssignCaseToAgentInputSchema>;

const AssignCaseToAgentOutputSchema = z.object({
  assigned_agent_id: z.string().describe('The ID of the agent to whom the case is assigned.'),
  ai_recommendations: z.object({
    scripts: z.string().optional().describe('AI-generated scripts for the agent to use.'),
    timing: z.string().optional().describe('AI-recommended timing for contacting the debtor.'),
  }).optional(),
  successProbability: z.number().optional().describe('Probability of success for assigned agent'),
});
export type AssignCaseToAgentOutput = z.infer<typeof AssignCaseToAgentOutputSchema>;

async function fetchDebtorCluster(debtorId: string): Promise<string> {
  // TODO: Implement fetching the debtor's cluster type from Firestore using debtorId.
  //  For now, return a placeholder value.
  return 'negotiator';
}

async function fetchAgentSpecializations(): Promise<string[]> {
  // TODO: Implement fetching the agent's specialization clusters from Firestore.
  // For now, return a placeholder value.
  return ['negotiator', 'overwhelmed'];
}

export async function assignCaseToAgent(input: AssignCaseToAgentInput): Promise<AssignCaseToAgentOutput> {
  return assignCaseToAgentFlow(input);
}

const assignCaseToAgentFlow = ai.defineFlow(
  {
    name: 'assignCaseToAgentFlow',
    inputSchema: AssignCaseToAgentInputSchema,
    outputSchema: AssignCaseToAgentOutputSchema,
  },
  async input => {
    // Fetch debtor cluster type from Firestore (replace with actual implementation)
    const debtorClusterType = await fetchDebtorCluster(input.debtor_id);
    // Fetch agent specialization clusters from Firestore (replace with actual implementation)
    const agentSpecializations = await fetchAgentSpecializations();

    // Call external AI service to get agent assignment recommendations
    const aiServiceUrl = 'https://ai-service.phoenix-ai.app/predict';
    const aiResponse = await fetch(aiServiceUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        case_id: input.case_id,
        debtor_id: input.debtor_id,
        amount: input.amount,
        days_overdue: input.days_overdue,
        debtor_cluster_type: debtorClusterType,
        agent_specializations: agentSpecializations,
      }),
    });

    if (!aiResponse.ok) {
      throw new Error(`AI service call failed with status ${aiResponse.status}`);
    }

    const aiData = await aiResponse.json();

    // Process AI service response to extract agent assignment and recommendations
    const assigned_agent_id = aiData.assigned_agent_id;
    const ai_recommendations = aiData.ai_recommendations;
    const successProbability = aiData.successProbability

    return {
      assigned_agent_id,
      ai_recommendations,
      successProbability,
    };
  }
);
