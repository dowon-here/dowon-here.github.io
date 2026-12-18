---
title: LoRa 릴레이망의 정보 최신성(AoI) 강화학습
head: IEEE Access, 2024.12, 제1저자 | 석사 연구, 2024.01–2024.08 | Python, Q-learning
figure: lora
caption: 개념도입니다. 논문의 실험 수치를 그린 것이 아닙니다.
facts:
  - term: 결과
    text: 기기가 밀집한 환경에서는 기존 방법인 LR-RL보다 AoI가 최대 23%, 데이터가 큰 환경에서는 QRS-MAC보다 31% 낮았습니다.
  - term: 맡은 일
    text: 알고리즘 설계, 시뮬레이터 구축, 논문 작성(제1저자)
  - term: 논문
    text: IEEE Access, 2024.12, DOI 10.1109/ACCESS.2024.3510776. 실험 코드는 정리 중이라 비공개입니다.
extra: lora-more
next:
  - href: /work/#w-dqn
    label: 앞선 연구
    title: 이기종 무선 네트워크의 DQN 기반 접속 제어
  - href: /work/data-layer/
    label: 이야기의 다음 장
    title: 고객 맞춤형 데이터 상품 판매 서비스
---

여러 IoT 기기가 릴레이를 거쳐 데이터를 보내면, 도착한 정보가 이미 오래된 것일 수 있습니다. 릴레이를 거칠지, 어떤 전송속도(SF)로 보낼지 Q-learning으로 골라 정보의 나이(AoI)를 줄이는 연구입니다. 두 결정을 따로 학습시키자 수렴하지 않았고, 쓸 수 있는 전송속도가 릴레이에 따라 달라진다는 점을 확인해 하나의 행동으로 묶었습니다.
