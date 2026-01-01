
import { GoogleGenAI } from "@google/genai";
import { LoanApplication, LoanApplicant } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getUnderwritingInsight = async (application: LoanApplication, applicant?: LoanApplicant) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Act as a Senior AI Loan Underwriter. Analyze the following loan application and provide a concise (2-3 sentences) risk assessment and recommendation.
        
        APPLICATION DETAILS:
        Applicant: ${application.applicantName}
        Loan Type: ${application.loanType}
        Amount Requested: $${application.amountRequested}
        Term: ${application.termMonths} months
        Purpose: ${application.purpose}
        AI Risk Score: ${application.aiScore}/1000
        
        ${applicant ? `APPLICANT PROFILE:
        Income: $${applicant.annualIncome}
        Credit Score: ${applicant.creditScore}
        Employment: ${applicant.employmentStatus}` : ''}
        
        Provide your assessment:
      `,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate AI insights at this time. Please review manually.";
  }
};
