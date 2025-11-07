# 디자인 토큰 사용 가이드

## 개요

이 프로젝트는 MCP(Model Context Protocol)를 통해 디자인 토큰을 제공합니다.
AI가 컴포넌트를 생성할 때 일관된 디자인 시스템을 유지하도록 도와줍니다.

## 구조

```
D:\mcp-test\
├── design-tokens.json          # 디자인 토큰 정의 파일
└── src\
    └── talk_to_figma_mcp\
        └── server.ts            # MCP 서버 (리소스로 토큰 제공)
```

## design-tokens.json 구조

```json
{
  "colors": {
    "primary": "#0055FF",
    "secondary": "#6B7280",
    ...
  },
  "typography": {
    "fontSize": { ... },
    "fontWeight": { ... }
  },
  "spacing": { ... },
  "borderRadius": { ... },
  "components": {
    "button": { ... },
    "input": { ... },
    "card": { ... }
  },
  "rules": {
    "button": {
      "minHeight": "40px",
      "禁止事項": [...]
    }
  }
}
```

## 사용 방법

### 1. AI에게 디자인 토큰 참조 요청

```
"버튼을 만들어줘. 디자인 토큰을 참조해서 만들어."
```

AI가 자동으로:
1. `design-tokens://tokens` 리소스를 읽습니다
2. `design_tokens_usage` 프롬프트를 참조합니다
3. 토큰에 정의된 값으로 컴포넌트를 생성합니다

### 2. 컴포넌트별 예시

#### 버튼 생성

```
"Primary 버튼을 만들어줘"
```

AI가 생성하는 코드:
```typescript
create_frame({
  x: 100,
  y: 100,
  width: 120,
  height: 44,
  name: "Primary Button",
  layoutMode: "HORIZONTAL",
  primaryAxisAlignItems: "CENTER",
  counterAxisAlignItems: "CENTER",
  paddingLeft: 24,  // spacing.lg
  paddingRight: 24,
  paddingTop: 12,   // spacing.sm
  paddingBottom: 12,
  cornerRadius: 8,  // borderRadius.md
  fillColor: { r: 0, g: 0.33, b: 1, a: 1 }  // colors.primary #0055FF
})
```

#### Input 생성

```
"이메일 입력 필드를 만들어줘"
```

AI가 생성하는 코드:
```typescript
create_frame({
  x: 100,
  y: 200,
  width: 300,
  height: 44,
  name: "Email Input",
  cornerRadius: 8,  // borderRadius.md
  strokeColor: { r: 0.82, g: 0.84, b: 0.87, a: 1 },  // #D1D5DB
  strokeWeight: 1
})
```

## 디자인 토큰 수정하기

### 색상 변경

`design-tokens.json` 파일을 수정:

```json
{
  "colors": {
    "primary": "#FF0055",  // 변경
    ...
  }
}
```

변경 후 MCP 서버를 재시작하면 자동으로 적용됩니다.

### 새로운 컴포넌트 규칙 추가

```json
{
  "components": {
    "checkbox": {
      "size": "20px",
      "borderRadius": "4px",
      "checkedColor": "#0055FF",
      "uncheckedBorder": "#D1D5DB"
    }
  },
  "rules": {
    "checkbox": {
      "minSize": "16px",
      "필수사항": [
        "label은 항상 오른쪽에 배치",
        "클릭 영역은 최소 44x44px"
      ]
    }
  }
}
```

## 프롬프트 커스터마이징

`src/talk_to_figma_mcp/server.ts`에서 프롬프트를 수정할 수 있습니다:

```typescript
server.prompt(
  "design_tokens_usage",
  "디자인 토큰 사용 규칙",
  (extra) => {
    return {
      messages: [{
        role: "assistant",
        content: {
          type: "text",
          text: `
          # 여기에 커스텀 규칙 추가
          
          ## 우리 팀만의 규칙
          - 모든 버튼은 그림자 효과 필수
          - 카드는 항상 12px border-radius
          - ...
          `
        }
      }]
    };
  }
);
```

## 베스트 프랙티스

### ✅ 좋은 예

```json
{
  "colors": {
    "button-primary": "#0055FF",
    "button-primary-hover": "#0044DD",
    "button-primary-disabled": "#CCDDFF"
  }
}
```

### ❌ 나쁜 예

```json
{
  "colors": {
    "blue": "#0055FF",
    "blue2": "#0044DD",
    "blue3": "#CCDDFF"
  }
}
```

## 확장 가능성

### 다크 모드 추가

```json
{
  "colors": {
    "light": {
      "primary": "#0055FF",
      "background": "#FFFFFF",
      "text": "#1F2937"
    },
    "dark": {
      "primary": "#4D94FF",
      "background": "#1F2937",
      "text": "#F9FAFB"
    }
  }
}
```

### 반응형 간격

```json
{
  "spacing": {
    "mobile": {
      "sm": "4px",
      "md": "8px",
      "lg": "16px"
    },
    "desktop": {
      "sm": "8px",
      "md": "16px",
      "lg": "24px"
    }
  }
}
```

## 문제 해결

### AI가 디자인 토큰을 참조하지 않는 경우

1. 명시적으로 요청하세요:
   ```
   "design-tokens://tokens를 참조해서 버튼을 만들어줘"
   ```

2. 프롬프트를 언급하세요:
   ```
   "design_tokens_usage 프롬프트를 따라서 만들어줘"
   ```

### 토큰 값이 적용되지 않는 경우

1. MCP 서버 재시작
2. `design-tokens.json` 파일 경로 확인
3. JSON 문법 오류 확인

## 참고 자료

- [MCP 문서](https://modelcontextprotocol.io/)
- [Zod 문서](https://zod.dev/)
- [Figma Plugin API](https://www.figma.com/plugin-docs/)

