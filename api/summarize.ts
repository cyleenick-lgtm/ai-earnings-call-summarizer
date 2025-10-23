// 이 코드는 Vercel과 같은 호스팅 환경에서 서버리스 함수로 동작합니다.
// 사용자의 브라우저가 아닌 서버에서 실행됩니다.

import { GoogleGenAI } from "@google/genai";

// Vercel과 같은 호스팅 플랫폼을 위한 타입 정의입니다.
// 로컬 테스트 시에는 이 부분을 주석 처리하거나 관련 패키지를 설치해야 할 수 있습니다.
interface VercelRequest {
  method: string;
  body: {
    transcript?: string;
  };
}

interface VercelResponse {
  status: (code: number) => {
    json: (data: object) => void;
  };
}

// API 키는 이제 서버에서 안전하게 관리됩니다.
// 이 키는 Vercel, Netlify 같은 호스팅 서비스의 '환경 변수' 설정에 추가해야 합니다.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // 이 오류는 사용자 브라우저가 아닌, 서버 로그에 나타납니다.
  throw new Error("API_KEY 환경 변수가 설정되지 않았습니다.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const getPrompt = (transcript: string) => `
You are an expert financial analyst assistant. Your task is to read the provided earnings conference call transcript and summarize it in a structured, clear, and concise format in Korean.

Follow these formatting rules STRICTLY:
1.  Identify key sections like "실적요약" (Earnings Summary), "부문별 상세 실적" (Segment Details), "주요 시장별 동향 및 전망" (Market Trends & Outlook), "M&A 및 재무 현황" (M&A and Financial Status), "가이던스" (Guidance), and "Q&A 주요 내용" (Q&A Highlights). If a section does not exist in the transcript, omit it.
2.  Use a '#' prefix for main section titles (e.g., '#실적요약').
3.  Under each section, use bullet points ('- ' or '• ') for key takeaways.
4.  For the Q&A section, prefix each question with 'Q. ' and each answer with 'A. '. Ensure there is a space after the prefix.

Here are two examples of the desired output format:

---
EXAMPLE 1:
#실적요약
- 매출: $61.9억 (+53%yoy) vs 컨센 $55.7억
- 조정 EPS: $0.93(+86%yoy) vs 컨센 $0.80

#Q&A 주요 내용
Q. 높은 증분 이익률 배경과 제품 복잡성이 이익률에 미치는 영향은 무엇입니까
A. 빠른 매출 성장을 수익성으로 연결시키는 데 성공. 인수한 CIT와 같은 기업들이 매우 좋은 성과를 내며 전체 이익률 개선에 기여하고 있음
---
EXAMPLE 2:
#실적
• 매출: $30.7b vs 컨센 $30.8b
• 조정 EPS: $0.540 VS 컨센 $0.536

#주요 Q&A
Q: Lumen, EchoStar 인수, 부채 감축, 배당, 자사주 매입 등을 고려할 때 "누구와도 자산을 바꾸지 않겠다"는 말은 AT&T가 더 이상 M&A 시장에 참여하지 않고, 현재 자산을 기반으로 한 유기적 성장에 집중하겠다는 의미로 해석해도 되겠습니까?
A. 절대 안 한다고 말할 수는 없지만, 경영진에게 "향후 5년간 성공에 필요한 모든 자산을 갖췄다"고 말하고 있습니다.
---

Now, please process the following transcript and provide the summary in the specified format.

Transcript:
${transcript}
`;

// 이 handler 함수가 '/api/summarize' 주소로 오는 요청을 처리합니다.
export default async function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  // POST 요청만 허용합니다.
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method Not Allowed' });
  }

  const { transcript } = request.body;

  if (!transcript) {
    return response.status(400).json({ error: 'Transcript is required' });
  }

  try {
    const geminiResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: getPrompt(transcript),
    });

    const summary = geminiResponse.text;
    return response.status(200).json({ summary });

  } catch (error) {
    console.error("백엔드에서 Gemini API 호출 오류:", error);
    return response.status(500).json({ error: 'AI 모델로부터 요약을 생성하는데 실패했습니다.' });
  }
}
