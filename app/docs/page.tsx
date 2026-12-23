import { MarkdownRenderer } from "@/components/markdown-renderer"

const content = `# 디자인 스팟 가이드

디자이너에게 영감을 주는 장소를 저장하고, 팀과 함께 공유하세요.

## 스팟을 저장하는 방법

1. 지도에서 장소를 선택합니다.
2. 사진과 메모를 추가합니다.
3. 태그를 지정해 나중에 쉽게 찾습니다.

## 편집 팁

장소의 분위기, 작업하기 좋은 시간대, 와이파이 정보를 기록해 보세요. **디자인 스팟**은 팀의 다음 방문지를 고르는 데 도움을 줍니다.

~~~text
카테고리: 카페
태그: 조용한, 자연광, 콘센트
~~~
`

export default function DocsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <div className="typeset typeset-docs">
        <MarkdownRenderer content={content} />
      </div>
    </main>
  )
}
