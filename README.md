# TRUE PC SERVICE

개인 PC 방문 및 무상 설치 지원 안내 페이지입니다.

## 상태 및 방문 일정 수정

`service.json`의 `completedSteps`에 완료한 단계 수(0~6)를 입력합니다. 다음 단계가 진행 중으로 표시됩니다.

- 보호자 협의 중에는 `visit.status`를 `coordinating`으로 설정하고 완료한 단계 수를 0~2로 유지합니다.
- 보호자와 방문 일정을 확정한 후에는 `visit.status`를 `confirmed`로 설정하고 완료한 단계 수를 3~6으로 갱신합니다.
- `visit.publicWindow`에는 `추후 안내` 또는 `2027년 1월 중순`과 같은 공개용 시기만 입력합니다. 월별 시기는 `초`, `중순`, `말`을 사용할 수 있습니다.

실명, 주소, 전화번호, 정확한 방문 날짜와 시간은 보호자에게 개별 안내합니다. 공개 저장소의 JSON, 코드, 문서, 커밋 메시지에는 해당 정보를 기재하지 않습니다.

## 배포

GitHub 저장소의 **Settings → Pages → Source**를 **GitHub Actions**로 설정합니다. `main`에 변경 사항을 올리면 Pages 워크플로가 자동 배포합니다. 워크플로는 **Actions**에서도 수동 실행할 수 있습니다.

로컬에서는 저장소 폴더에서 `python3 -m http.server 8000`을 실행한 뒤 `http://localhost:8000`을 엽니다.
