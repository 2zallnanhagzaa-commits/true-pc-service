const stages = [
  '견적 작성',
  '제품 구매 및 배송',
  '보호자 협의 및 방문 일정 확정',
  'PC 설치 및 초기 설정',
  '작동 점검 및 사용 안내',
  '지원 완료',
];

const visitStatuses = {
  coordinating: {
    label: '보호자 협의 중',
    title: '방문 일정 미확정',
    description: '방문 일정은 보호자와 협의한 후 확정합니다.',
  },
  confirmed: {
    label: '방문 일정 확정',
    title: '방문 일정이 확정되었습니다',
    description: '정확한 날짜와 시간은 보호자를 통해 개별 안내합니다.',
  },
};

const byId = (id) => document.getElementById(id);

function renderStages(completedSteps) {
  byId('steps').replaceChildren(...stages.map((label, index) => {
    const completed = index < completedSteps;
    const current = index === completedSteps;
    const item = document.createElement('li');
    if (completed) item.className = 'done';
    if (current) {
      item.className = 'current';
      item.setAttribute('aria-current', 'step');
    }

    const marker = document.createElement('span');
    marker.className = 'dot';
    marker.setAttribute('aria-hidden', 'true');
    marker.textContent = completed ? '✓' : String(index + 1);

    const name = document.createElement('span');
    name.textContent = label;

    const status = document.createElement('span');
    status.className = 'step-state';
    status.textContent = completedSteps === null ? '확인 불가' : completed ? '완료' : current ? '진행 중' : '대기';
    item.append(marker, name, status);
    return item;
  }));
}

async function loadService() {
  try {
    const response = await fetch('./service.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('Service data unavailable');

    const { completedSteps, visit } = await response.json();
    const windowLabel = visit?.publicWindow;
    if (!Number.isInteger(completedSteps) || completedSteps < 0 || completedSteps > stages.length ||
        !Object.hasOwn(visitStatuses, visit?.status) ||
        (visit.status === 'confirmed') !== (completedSteps >= 3) ||
        (windowLabel !== '추후 안내' && !/^\d{4}년 (?:[1-9]|1[0-2])월 (?:초|중순|말)$/.test(windowLabel))) {
      throw new Error('Invalid service data');
    }

    const status = visitStatuses[visit.status];
    byId('status').textContent = status.label;
    byId('date').textContent = status.title;
    byId('message').textContent = status.description;
    byId('time').textContent = windowLabel;
    byId('progress').textContent = `${stages.length}단계 중 ${completedSteps}단계 완료`;
    renderStages(completedSteps);
  } catch {
    byId('status').textContent = '상태 확인 불가';
    byId('date').textContent = '방문 정보를 불러오지 못했습니다';
    byId('message').textContent = '잠시 후 페이지를 새로고침해 주세요.';
    byId('time').textContent = '확인 불가';
    byId('progress').textContent = '진행 현황 확인 불가';
    renderStages(null);
  }
}

loadService();
