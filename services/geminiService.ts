export const summarizeTranscript = async (transcript: string): Promise<string> => {
  try {
    // 이제 Google API 대신 우리가 만든 백엔드 엔드포인트로 transcript를 보냅니다.
    const response = await fetch('/api/summarize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ transcript }),
    });

    if (!response.ok) {
      // 서버가 오류를 반환하면, 응답 본문에서 오류 메시지를 가져옵니다.
      const errorData = await response.json();
      throw new Error(errorData.error || `Server error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.summary;
  } catch (error) {
    console.error("백엔드 API 호출 오류:", error);
    // 사용자에게 더 친절한 오류 메시지를 제공합니다.
    throw new Error("요약 서비스에 연결하지 못했습니다. 잠시 후 다시 시도해주세요.");
  }
};
