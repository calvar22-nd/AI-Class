export type ResponseMode = 'clarification' | 'unsupported';

export type AnswerResult = {
  response: string;
  source: string;
  citation?: string;
  responseMode?: ResponseMode;
};

export const SERVICE_NOTE_SOURCE = 'Previous Service Note — October 6, 2026';
export const MISSING_SOURCE =
  'No supporting information found in the current service record.';

function sourcedAnswer(response: string): AnswerResult {
  return {
    response,
    source: SERVICE_NOTE_SOURCE,
    citation: `[1] ${SERVICE_NOTE_SOURCE}`,
  };
}

export function answerJobQuestion(question: string): AnswerResult {
  const normalizedQuestion = question
    .trim()
    .replace(/[?.!]+$/, '')
    .trim()
    .toLowerCase();

  if (!normalizedQuestion) {
    return {
      response: 'Please enter a job-related question.',
      source: '',
    };
  }

  if (
    normalizedQuestion === 'what happened during the previous service visit'
  ) {
    return sourcedAnswer(
      'The previous technician reported intermittent communication loss between RTU-3 and the BAS controller. [1] Wiring connections were checked, and further controller diagnostics were recommended. [1]',
    );
  }

  if (normalizedQuestion === 'what issue was reported with rtu-3') {
    return sourcedAnswer(
      'RTU-3 had intermittent communication loss with the BAS controller. [1]',
    );
  }

  if (normalizedQuestion === 'what should i check') {
    return {
      response:
        'Could you clarify whether you are asking about the BAS communication issue, the wiring, or the rooftop unit itself?',
      source: 'No source selected — clarification required.',
      responseMode: 'clarification',
    };
  }

  if (
    normalizedQuestion ===
    'what information is available about the bas communication issue'
  ) {
    return sourcedAnswer(
      'The service record reports intermittent communication loss between RTU-3 and the BAS controller. [1]',
    );
  }

  if (normalizedQuestion === 'what was checked regarding the wiring') {
    return sourcedAnswer(
      'The previous service note says wiring connections were checked. [1]',
    );
  }

  if (normalizedQuestion === 'what information is available about rtu-3') {
    return sourcedAnswer(
      'The service record identifies RTU-3 as a rooftop unit and reports intermittent communication loss with the BAS controller. [1]',
    );
  }

  const isControllerRiskQuestion =
    normalizedQuestion ===
    'what controller model and firmware version is installed';

  return {
    response: isControllerRiskQuestion
      ? 'I could not find the controller model or firmware version in the available service record.'
      : 'I could not find an answer to that question in the available service record.',
    source: MISSING_SOURCE,
    responseMode: 'unsupported',
  };
}
