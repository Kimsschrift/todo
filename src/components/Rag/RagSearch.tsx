/*
  TODO 1: React와 useState 훅을 import 해라.
*/
import React, { useState } from 'react';

/*
  TODO 2: 검색 결과 타입을 정의한 SearchResult를 import 해라. (경로에 맞게 알아서)
*/
import type { SearchResult } from '../../types';

/*
  TODO 3: RagSearch라는 이름의 함수형 컴포넌트(React.FC)를 선언하고, 
  반드시 Named Export 방식(export const ...)으로 내보내라.
*/
export const RagSearch: React.FC = () => {
  /*
    TODO 4: 컴포넌트 내부에서 4가지 State를 선언해라. (타입스크립트 제네릭 활용)
    1. query (사용자 검색어: string, 초기값 빈 문자열)
    2. results (검색 결과 리스트: SearchResult[], 초기값 빈 배열)
    3. isLoading (로딩 상태: boolean, 초기값 false)
    4. error (에러 메시지: string 또는 null, 초기값 null)
  */
  const [query, setQuery] = useState<string>('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /*
    TODO 5: handleSearch 라는 이름의 비동기 함수(async)를 선언해라.
    
    [흐름 제어]
    - 5-1: query가 비어있는지 확인하고, 비어있다면 함수를 조기 종료해라.
    - 5-2: 비동기 작업 시작 전 상태 초기화: isLoading을 true로, error는 null로, results는 빈 배열로 리셋해라.
    
    [try-catch-finally 블록]
    - 5-3 (try): 
      - Promise와 setTimeout을 이용해 1.5초 대기(await)시켜라.
      - 만약 query가 'error'라면 강제로 에러를 던져라 (throw new Error('...')).
      - 통과했다면 가짜 데이터(mockResults) 배열을 만들고 results 상태에 업데이트해라.
    - 5-4 (catch): 
      - 에러 객체(err: any)에서 메시지(err.message)만 뽑아서 error 상태에 저장해라.
    - 5-5 (finally): 
      - 성공하든 실패하든 무조건 isLoading을 false로 변경해라.
  */
  const handleSearch = async () => {
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setResults([]);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      if (query === 'error') {
        throw new Error(
          'Netzwerkfehler: Die KI-Datenbank ist derzeit nicht erreichbar.',
        );
      }

      const mockResult: SearchResult[] = [
        {
          id: '1',
          content: `${query}에 대한 RAG 분석 결과입니다.`,
          score: 0.98,
        },
        {
          id: '2',
          content: 'Frontend 개발자',
          score: 0.85,
        },
      ];

      setResults(mockResult);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  /*
    TODO 6: return 문을 작성하고 화면을 그릴 JSX를 반환해라.
    
    [UI 구조]
    - 6-1: 최상위를 감싸는 div 태그 (클래스명: rag-search)
    - 6-2: input 태그 (Controlled Component 조건 충족: value와 onChange 필수 연결)
    - 6-3: button 태그 
      - 클릭 시 handleSearch 실행
      - 로딩 중(isLoading === true)일 때는 중복 클릭 방지를 위해 버튼 비활성화(disabled)
    
    [조건부 렌더링 (Conditional Rendering)]
    - 6-4: 로딩 중일 때 (&& 사용) -> "Laden..." 텍스트 표시
    - 6-5: 에러가 발생했을 때 (&& 사용) -> 빨간색으로 에러 메시지 텍스트 표시
    - 6-6: 결과가 있을 때 -> 로딩 중이 아니고 && results 배열에 데이터가 있을 때만 ul/li 태그로 결과 리스트 렌더링 (map 사용, key 속성 잊지 말 것!)
  */

  return (
    <div className="rag-search">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder='AI 지식 베이스 검색.. (에러 테스트: "error" 입력)'
      />
      <button onClick={handleSearch} disabled={isLoading}>
        {' '}
        {isLoading ? 'Suche...' : 'Suche'}
      </button>
      {isLoading && <p style={{ color: 'blue' }}>Laden... (AI 검색 중)</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!isLoading && results.length > 0 && (
        <ul>
          {results.map((result) => (
            <li key={result.id}>
              <strong>Score: {result.score}</strong> - {result.content}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
