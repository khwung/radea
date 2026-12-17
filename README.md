# 라데아 대륙 · GitHub + Vercel 배포용

기존에 검수한 홈페이지와 동일한 정적 웹 프로젝트입니다.
별도 서버, 데이터베이스, npm 설치, 빌드, 환경 변수 없이 사용할 수 있습니다.

## 1. 실행 및 폴더 구조

- ZIP을 모두 풀고 `radea-vercel` 폴더 안의 `public/index.html`을 열면 미리 볼 수 있습니다.
- GitHub에 등록할 폴더는 `public`만이 아니라 `vercel.json`이 있는 `radea-vercel` 전체입니다.
- `public/cards/` — 원본 인물 명함 115장 (1600×900 WebP)
- `public/art/` — 웹용 투명 인물 누끼 115장
- `public/faces/` — 프로필 이미지 115장
- `public/bg/` — 홈페이지에 사용하는 건축, 국가, 지역 배경
- `public/crests/` — 세력 문장 SVG
- `public/map.webp`, `public/borders.js` — 세계지도와 국경선
- `source-assets/cutouts/` — 원본 투명 누끼 PNG 115장 (832×1216, 4.5px 외곽선), 편집용
- `source-assets/map/` — 라이노 작업 세계지도 SVG 및 변환 스크립트
- `vercel.json` — 배포 설정. 공개 대상은 public 폴더뿐입니다.

## 2. GitHub Desktop으로 등록하기 (Windows)

1. https://desktop.github.com/ 에서 GitHub Desktop을 설치하고 GitHub 계정에 로그인합니다.
2. File → Add Local Repository에서 압축을 푼 `radea-vercel` 폴더를 지정합니다.
3. Git 저장소가 아니라는 메시지가 나오면 같은 폴더에 저장소를 만들어 주세요. 새 하위 폴더를 별도로 만들 필요가 없습니다. Git ignore 및 License 항목은 None으로 둡니다 (기존 .gitignore 유지). README 자동 생성은 끕니다.
   Git이 이미 설치되어 있다면 해당 폴더에서 `git init -b main`을 먼저 실행해도 됩니다.
4. Changes 화면에서 모든 파일을 초기 커밋합니다 (Summary: Initial Radea website, Commit to main). 이미 초기 커밋이 있다면 건너뜁니다.
5. Publish repository를 누르고 이름을 `radea-vercel`로 설정합니다. Keep this code private를 체크한 상태로 Publish합니다.

GitHub 웹사이트에서 ZIP 파일 자체를 올리는 방식은 피하세요. 압축을 푼 프로젝트 전체를 GitHub Desktop으로 등록하면 파일이 많아도 편리합니다.

## 3. Vercel 연결과 배포

1. https://vercel.com/new 에서 GitHub 계정을 연결하고 위 저장소를 Import합니다.
2. 저장소 접근 권한을 요청하면 해당 저장소를 선택합니다.
3. 아래 설정을 확인합니다. 포함된 vercel.json이 설치와 빌드를 건너뛰고 public 폴더만 서비스하도록 지정합니다.

| 항목 | 설정 |
|---|---|
| Framework Preset | Other |
| Root Directory | ./ (저장소 최상위) |
| Build Command | 비워 둠 (설정 파일에서 건너뜀) |
| Install Command | 비워 둠 (설정 파일에서 건너뜀) |
| Output Directory | public |
| Environment Variables | 없음 |

4. 홈페이지를 공개하려는 경우 Deploy를 누릅니다. 완료된 Vercel 주소를 확인합니다. 계속 비공개로 유지하려면 아래 공개 범위 안내를 먼저 확인합니다.

## 4. 앞으로 업데이트하는 방법

컴퓨터에 풀어 둔 같은 프로젝트 폴더에서 원하는 파일을 수정하거나 교체하고 GitHub Desktop에서 Commit → Push origin을 누르면 Vercel이 변경 내용을 감지해 다시 배포합니다. 새로운 저장소나 프로젝트를 만들 필요가 없습니다.

- 명함을 교체할 때는 동일한 인물 코드와 파일명을 유지합니다 (예: AA.webp).
- 인물용 웹 누끼와 프로필 이미지도 같은 코드를 유지합니다. 편집용 원본 PNG는 그대로 보관합니다.
- 인물 정보는 public/data.js, 홈페이지 이야기와 연대기는 public/tales.js 및 public/app.js에 있습니다.
- 지도 국경선 편집시 SVG의 경로 순서를 확인한 뒤 source-assets/map/borders.py를 Python으로 실행하면 public/borders.js가 갱신됩니다.
- 인물 도감과 연대기는 현재 내부 페이지입니다. 추후 별도 사이트 URL로 연결할 수 있습니다.

## 공개 범위 안내

GitHub 저장소의 Private 설정은 소스 저장소를 비공개로 유지하지만 Vercel의 홈페이지 공개 여부는 별개입니다. 명함에 상세 인물 설정이 포함되어 있으므로 홈페이지를 비공개로 유지하려면 Vercel의 Deployment Protection에서 운영 주소까지 보호하는 설정을 확인하세요. Hobby 플랜의 일반 보호 설정은 운영 주소를 보호하지 않습니다. 현재 ZIP에는 별도의 로그인 기능이 없으며, 실제 배포 및 계정 연결은 아직 하지 않았습니다.

공식 가이드
- https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-an-existing-project-to-github-using-github-desktop
- https://vercel.com/docs/git
- https://vercel.com/docs/builds/configure-a-build
- https://vercel.com/docs/deployment-protection

## 5. 이미지 도감 추가 (2026-12-17)
- 기존 상단 메뉴의 **이미지 도감**, 인물 도감 상단 링크, 인물 명함의 이미지 도감 링크에서 열 수 있습니다.
- `#gallery`: 일반 이미지 5,240장, 115명. `#special`: SX 특별 이미지 5,000장, 100명.
- 실제 R2 목록 파일에 기재된 총 10,240개 파일 경로를 사용합니다. 이미지 본체는 R2에 있으며 GitHub에 복제하지 않습니다.
- 대표 이미지와 프로필은 기존 public/art, public/faces를 이용합니다.
- PC 고서형 두 페이지 구성, 모바일 세로 구성, 소속/이름 검색, 실제 파일 기준 분류, 페이지 나누기, 확대 열람을 지원합니다.
- SX 탭은 최초 진입 시 안내창을 표시하며 예를 누르면 같은 탭 세션에서 다시 묻지 않습니다. 아니오 또는 Escape는 일반 이미지 도감으로 돌아갑니다.
- 이 안내는 단순 자기확인입니다. 본인·나이 인증, 로그인 연동, 접근 제한이 구현된 것이 아닙니다. 젠잇에서의 인증이 독립적인 홈페이지나 공개 R2 URL에 자동 적용되지 않습니다. 성인 대상 콘텐츠의 법적 적합성 및 외부 공개 범위는 배포 전 운영자가 확인해야 합니다.
- 현재 R2 주소는 공개 개발 URL입니다. 트래픽이 증가하면 Cloudflare 커스텀 도메인으로 교체할 것을 권장합니다. R2 실제 이미지 응답은 이 작업 환경에서 검증하지 못했습니다.
- SP는 업로드 목록에 없어 빈 탭으로 표시됩니다. BK/N/1.png의 확장자 및 서브 인물의 비연속 감정 번호는 원래 경로 그대로 사용합니다.

### R2에 더 업로드한 후
1. CMD에서 `rclone lsf radea:radea --recursive --files-only > "%USERPROFILE%\Desktop\radea_images.txt"`
2. 프로젝트 폴더에서 `python tools/update_gallery_manifest.py "%USERPROFILE%\Desktop\radea_images.txt"`
3. gallery-data.js의 장수와 경로를 확인하고 GitHub Desktop에서 Commit → Push origin.
4. R2 도메인을 교체할 때는 위 Python 명령 끝에 `--base-url https://새로운-이미지-도메인`을 추가합니다.

## 6. 최종 BGM 및 SX 명칭 업데이트
- 사용자가 제공한 특별이미지50개_수정.json의 code/name만 가져와 모든 SX 1~50 이미지의 표시 명칭에 적용합니다. 기존 SX 번호와 이미지 경로는 유지했습니다. 이미지 생성 프롬프트는 웹 프로젝트에 포함하지 않았습니다.
- BGM: 잠든 신들의 정원 V2 (public/audio/garden-of-sleeping-gods.mp3, 약 4분 46초).
- 최초 방문 시 음악을 켤지 선택합니다. 자동 반복, 상단 재생/일시정지 버튼, 전체 메뉴 및 하단 볼륨 조절을 제공합니다. 초기 볼륨은 30%입니다.
- 음악 선택과 볼륨은 브라우저에 기억됩니다. 브라우저가 자동재생을 차단하면 다시 입장 선택창을 표시합니다. 사이트의 내부 페이지 이동은 같은 오디오 객체를 사용합니다.
- 이 버전은 별도의 이전 패치 없이 통째로 배포 가능한 완성 소스입니다. 기존 GitHub 저장소가 있다면 압축을 푼 radea-vercel의 내용을 저장소 루트에 덮어쓰고 커밋/푸시합니다.
