# Jenny Park product imagery

Higgsfield로 만든 제품 이미지와 영상을 원본 사진과 비교해 보여주는 포트폴리오 사이트입니다.
HTML, CSS, JavaScript만으로 만들어져서 따로 설치하거나 빌드할 것이 없습니다.

## GitHub Pages로 공개하기

1. 이 저장소의 **Settings** 탭으로 들어갑니다.
2. 왼쪽 메뉴에서 **Pages**를 누릅니다.
3. **Source**를 `Deploy from a branch`로 둡니다.
4. **Branch**를 `main`, 폴더를 `/ (root)`로 고르고 **Save**를 누릅니다.
5. 1~2분 뒤 `https://think2output.github.io/product-imagery/` 에서 열립니다.

## 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 뼈대와 고정 문구(제목, Approach, 맺음말) |
| `styles.css` | 디자인(색, 글꼴, 배치) |
| `script.js` | 동작(영상 벽, 비교 슬라이더, 확대 뷰어) |
| `data.js` | **프로젝트, 디테일 컷, 영상 목록. 내용을 바꿀 때는 이 파일만 고치면 됩니다.** |
| `assets/projects/` | 프로젝트별 이미지 |
| `assets/videos/` | 영상 (`-loop`는 상단용 가벼운 무음 사본) |
| `assets/posters/` | 영상이 뜨기 전에 보이는 정지 이미지 |
| `assets/fonts/` | 글꼴 파일 |

## 프로젝트 추가하기

1. `assets/projects/` 안에 새 폴더를 만들고 이미지를 넣습니다. 예: `06-new-product/reference.webp`, `result-01.webp`
2. `data.js`의 `projects` 안에서 기존 블록 하나를 복사해 붙이고 제목, 설명, 파일 경로를 바꿉니다.
3. 이미지마다 실제 가로(`w`), 세로(`h`) 픽셀 값을 적습니다.

- `comparison: "slider"`는 원본과 결과물의 각도와 크기가 거의 같을 때만 씁니다. 아니면 `"side-by-side"`를 씁니다.
- `visible: false`로 두면 지우지 않고 숨길 수 있습니다.
- `order` 숫자가 작을수록 먼저 나옵니다.

## 영상 추가하기

1. 전체 영상을 `assets/videos/`에, 정지 이미지를 `assets/posters/`에 넣습니다.
2. `data.js`의 `films`에 한 줄을 추가합니다.
3. 상단에는 `visible: true`인 영상 중 앞에서 5개가 동시에 재생됩니다. `featured: true`인 영상이 처음에 펼쳐져 있습니다.
4. 프로젝트 옆에 영상을 붙이려면 그 프로젝트에 `motion: "영상 id"`를 적습니다.

## 지금 숨겨 둔 것

- 네이비 코듀로이 팬츠 프로젝트(`corduroy-trouser`): 결과물의 가죽 라벨 글자가 원본과 달라서 `visible: false`로 두었습니다.
