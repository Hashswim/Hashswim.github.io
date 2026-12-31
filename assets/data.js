// 사이트의 모든 문구는 이 파일에서 고칩니다. ko = 한국어, en = English
window.SITE = {
  "ui": {
    "ko": {
      "nav.about": "자기소개",
      "nav.projects": "프로젝트",
      "nav.experience": "경력·학력",
      "nav.education": "교육·자격",
      "ui.top": "맨 위로",
      "resume": "이력서 PDF",
      "portfolio": "포트폴리오 PDF",
      "blog": "기술 블로그",
      "featured": "대표 프로젝트",
      "others": "그 외 프로젝트",
      "experience": "경력 및 학력",
      "education": "교육 및 자격",
      "certs": "자격 · 수상",
      "list": "프로젝트 목록",
      "home": "처음으로",
      "more": "자세히 보기",
      "problem": "문제",
      "built": "내가 구현한 기능과 설계 판단",
      "results": "결과",
      "lesson": "배운 점",
      "stack": "사용 기술",
      "links": "링크",
      "role": "역할",
      "period": "기간",
      "before": "개선 전",
      "after": "개선 후",
      "latCap": "명령 → 장비 응답 → 화면 반영",
      "latBefore": "앞의 처리가 끝나기를 기다리는 동기 통신",
      "latOk": "비동기 통신으로 전환",
      "title": "서수영 · Application SW Engineer",
      "batchCap": "엑셀 적재 배치",
      "batch1": "첫 실행",
      "batch1v": "인력 300명 · 이력 1,257건 적재",
      "batch2": "같은 파일 다시 실행",
      "batch2v": "중복 없이 그대로",
      "reanalysis": "재분석",
      "cover": "자기소개서 PDF"
    },
    "en": {
      "nav.about": "About",
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.education": "Education",
      "ui.top": "Back to top",
      "resume": "Resume PDF (KO)",
      "portfolio": "Portfolio PDF (KO)",
      "blog": "Tech blog",
      "featured": "Featured projects",
      "others": "Other projects",
      "experience": "Experience & Education",
      "education": "Training & Certificates",
      "certs": "Certificates · Awards",
      "list": "All projects",
      "home": "Home",
      "more": "Read more",
      "problem": "Problem",
      "built": "What I built and why",
      "results": "Results",
      "lesson": "What I learned",
      "stack": "Stack",
      "links": "Links",
      "role": "Role",
      "period": "Period",
      "before": "Before",
      "after": "After",
      "latCap": "Command → device reply → screen",
      "latBefore": "Synchronous, each step waited for the last",
      "latOk": "Switched to async I/O",
      "title": "Su Young Seo · Application SW Engineer",
      "batchCap": "Excel loading batch",
      "batch1": "First run",
      "batch1v": "300 people · 1,257 records loaded",
      "batch2": "Same file again",
      "batch2v": "No duplicates",
      "reanalysis": "Re-analysis",
      "cover": "Cover Letter PDF (KO)"
    }
  },
  "hero": {
    "ko": {
      "name": "서수영",
      "role": "Application SW Engineer",
      "lead": "의료기기 장비 제어 프로그램 개발부터 출시 전 테스트까지 맡았습니다.<br>데이터 흐름을 추적해 원인을 찾고, 구현부터 검증까지 책임집니다."
    },
    "en": {
      "name": "Su Young Seo",
      "role": "Application SW Engineer",
      "lead": "I built the PC software that controls a medical device and ran its pre-release testing.<br>I trace data flows to find root causes, and own the work from implementation to verification."
    }
  },
  "contact": {
    "email": "ss991117@naver.com",
    "github": "https://github.com/Hashswim",
    "blog": "https://velog.io/@khan991117",
    "resume": "downloads/resume.pdf?v=5",
    "portfolio": "downloads/portfolio.pdf?v=5",
    "cover": "downloads/cover-letter.pdf?v=5"
  },
  "about": {
    "ko": {
      "title": "자기소개",
      "crumb": "About",
      "sum": "의료기기 장비 제어 프로그램을 만들며 1년간 일했고, SK AX의 SKALA 과정에서 서비스 배포와 운영을 익혔습니다.",
      "paras": [
        [
          "장비와 연결되는 프로그램을 만들어 왔습니다.",
          "디지털센트에서 치매진단 의료기기 ScentSmart의 PC 프로그램을 개발했습니다. 발향장치 12개를 COM 포트로 제어하고, 제어보드에서 올라오는 센서값과 상태를 화면에 보여주는 일이었습니다. 시제품과 통합한 뒤 늦어진 장비 응답은 동기 방식이던 통신을 비동기로 바꿔 줄였습니다."
        ],
        [
          "만든 것은 테스트로 증명합니다.",
          "GMP 인증을 준비하며 정상·예외·경계 조건의 테스트케이스 200여 건을 직접 작성하고 실행했고, 출시 전에 결함 40여 건을 찾았습니다. 그 뒤로 기능을 만들 때 \"문제가 생기면 무엇을 보고 원인을 찾을 수 있는가\"를 먼저 생각합니다."
        ],
        [
          "빌드와 배포까지 책임집니다.",
          "C++17·Qt 6로 만든 Windows 프로그램을 GitHub Actions로 빌드해 매장에 직접 설치했고, SKALA에서는 Docker, CI, Kubernetes로 서비스를 배포하는 과정을 익혔습니다. 엔지니어가 매일 믿고 쓰는 개발·검증 지원 툴을 만들고 싶습니다."
        ]
      ],
      "skillsTitle": "기술",
      "skills": [
        [
          "언어",
          "Python, C++17, C#, Java 21, Swift"
        ],
        [
          "데스크톱 · 툴",
          "PySide6(Qt for Python), Qt 6, Windows Forms, FastAPI, REST API"
        ],
        [
          "장치 연동",
          "Serial(COM) 통신, ATmega 제어보드, ESP32, BLE"
        ],
        [
          "테스트 · 품질",
          "테스트케이스 설계(정상·예외·경계), 장치·SW 통합 검증, IEC 62304 기반 SW 문서화, Jira"
        ],
        [
          "빌드 · 배포",
          "Git, GitHub Actions, Jenkins, Docker, Kubernetes(AWS EKS)"
        ],
        [
          "DB · Data",
          "PostgreSQL, MySQL, SQLite, SQL(SQLD), Pandas, PyTorch, MLflow"
        ]
      ]
    },
    "en": {
      "title": "About",
      "crumb": "About",
      "sum": "I spent a year building control software for a medical device, then learned deployment and operations at SK AX's SKALA program.",
      "paras": [
        [
          "I build software that connects to hardware.",
          "At Digital Cent I developed the PC software for ScentSmart, a dementia-screening medical device. It controlled 12 scent-release units over a COM port and displayed sensor values and status from the control board. After integration with the prototype, device responses lagged on screen; I moved the synchronous communication to an asynchronous design and reduced the delay."
        ],
        [
          "I prove what I build with tests.",
          "Preparing for GMP certification, I wrote and ran about 200 test cases covering normal, error and boundary conditions and found about 40 defects before release. Since then, the first thing I ask when building a feature is: if something goes wrong, what will tell me why?"
        ],
        [
          "I own the build and the deployment.",
          "I built a C++17/Qt 6 Windows app with GitHub Actions and installed it on site for a client, and at SKALA I deployed services with Docker, CI and Kubernetes. I want to build development and validation tools that engineers trust every day."
        ]
      ],
      "skillsTitle": "Skills",
      "skills": [
        [
          "Languages",
          "Python, C++17, C#, Java 21, Swift"
        ],
        [
          "Desktop · Tools",
          "PySide6 (Qt for Python), Qt 6, Windows Forms, FastAPI, REST API"
        ],
        [
          "Device I/O",
          "Serial (COM), ATmega control board, ESP32, BLE"
        ],
        [
          "Testing · Quality",
          "Test case design (normal/error/boundary), device-software integration testing, IEC 62304 documentation, Jira"
        ],
        [
          "Build · Deploy",
          "Git, GitHub Actions, Jenkins, Docker, Kubernetes (AWS EKS)"
        ],
        [
          "DB · Data",
          "PostgreSQL, MySQL, SQLite, SQL (SQLD), Pandas, PyTorch, MLflow"
        ]
      ]
    }
  },
  "featured": [
    "scentsmart",
    "gonggan",
    "toolguard",
    "talence",
    "esp32",
    "anigen"
  ],
  "others": [
    "zipsa",
    "split"
  ],
  "projects": {
    "scentsmart": {
      "img": "assets/img/scentsmart.jpg?v=3",
      "visual": "latency",
      "ko": {
        "name": "ScentSmart",
        "crumb": "디지털센트 / 2024–2025",
        "card": "의료기기 발향장치 12종을 제어하는 PC 프로그램을 만들고, 통신을 비동기로 바꿔 장비 응답 지연을 줄였습니다.",
        "line": "의료기기 장비 제어·모니터링 프로그램",
        "stack": "Python · PySide6 · C# WinForms · Serial(COM)",
        "role": "실무 · PC 프로그램 개발, 장치·SW 통합 검증",
        "sum": "치매진단 의료기기 ScentSmart의 후각 검사 화면과 발향장치 12종 제어·유량 모니터링 프로그램을 개발했습니다.",
        "problemTitle": "장비는 응답했는데, 화면은 늦었습니다",
        "problem": [
          "시제품 제작 업체와 장치·SW를 통합하자, 명령을 보낸 뒤 장비 응답이 화면에 늦게 반영됐습니다. 검사 화면에서는 장비 상태가 바로 보여야 했기 때문에 이 지연을 줄여야 했습니다."
        ],
        "figCap": "전시 현장에서 장비로 시향하는 모습",
        "flowTitle": "검사 화면에서 장비까지",
        "flow": [
          [
            "검사 화면",
            "Python · PySide6"
          ],
          [
            "제어 프로그램",
            "C# · WinForms"
          ],
          [
            "장비 통신",
            "Serial(COM)"
          ],
          [
            "제어보드",
            "ATmega · 발향장치 12종"
          ]
        ],
        "tableTitle": "프로그램 구성",
        "table": [
          [
            "검사 화면",
            "Python·PySide6로 후각 검사를 진행하는 화면을 구현했습니다."
          ],
          [
            "장비 제어",
            "C#·Windows Forms로 발향장치 12종을 개별 제어하고 유량을 모니터링하는 프로그램을 만들었습니다."
          ],
          [
            "장비 통신",
            "COM 포트로 ATmega 제어보드의 센서값과 상태를 받아 화면에 표시했습니다."
          ]
        ],
        "items": [
          [
            "지연 구간을 나눠서 찾기",
            "데이터가 전달되는 경로와 처리되는 경로를 나눠 확인했고, 앞의 처리가 끝나기를 기다리는 동기 통신에서 병목을 찾았습니다."
          ],
          [
            "동기 통신을 비동기로 바꾸기",
            "통신을 비동기 방식으로 바꿔, 장비 응답이 화면에 늦게 반영되던 문제를 줄였습니다."
          ],
          [
            "테스트케이스로 출시 전 결함 찾기",
            "GMP 인증을 준비하며 정상·예외·경계 조건의 테스트케이스 200여 건을 설계·실행했고, 출시 전 결함 40여 건을 찾아 수정했습니다. IEC 62304 기반 SW 문서화와 사이버보안 시험·인허가 심사 보완에도 참여했습니다."
          ]
        ],
        "results": [
          [
            "지연 감소",
            "동기 통신을 비동기로 전환"
          ],
          [
            "200여 건",
            "테스트케이스 설계·실행"
          ],
          [
            "40여 건",
            "출시 전 결함 발견·수정"
          ],
          [
            "Best 10",
            "2025 MEDITEK Innovation Awards (회사·제품)"
          ]
        ],
        "lesson": "화면에 보이는 증상만으로는 원인을 찾을 수 없었고, 데이터가 전달되는 경로와 처리되는 경로를 나눠 확인해야 했습니다.",
        "meta": [
          [
            "기간",
            "2024.11 – 2025.10"
          ],
          [
            "사용 기술",
            "Python, PySide6, C#, Windows Forms, Serial(COM), ATmega"
          ]
        ]
      },
      "en": {
        "name": "ScentSmart",
        "crumb": "Digital Cent / 2024–2025",
        "card": "Built the PC software that drives 12 scent units in a medical device, and reduced device response delay by moving to async communication.",
        "line": "Control and monitoring software for a medical device",
        "stack": "Python · PySide6 · C# WinForms · Serial (COM)",
        "role": "Work · Desktop software, device-software integration testing",
        "sum": "Developed the olfactory test screen and the control and flow-monitoring program for 12 scent-release units of ScentSmart, a dementia-screening medical device.",
        "problemTitle": "The device replied, but the screen was late",
        "problem": [
          "After integrating the software with the prototype from our manufacturing partner, device replies were slow to show up on screen. The test screen had to reflect device state immediately, so the delay had to go."
        ],
        "figCap": "Visitors trying the device at an exhibition",
        "flowTitle": "From the test screen to the device",
        "flow": [
          [
            "Test screen",
            "Python · PySide6"
          ],
          [
            "Control app",
            "C# · WinForms"
          ],
          [
            "Device link",
            "Serial (COM)"
          ],
          [
            "Control board",
            "ATmega · 12 units"
          ]
        ],
        "tableTitle": "How the software is organized",
        "table": [
          [
            "Test screen",
            "Implemented the olfactory test flow with Python and PySide6."
          ],
          [
            "Device control",
            "Built a C# Windows Forms program that controls each of the 12 scent units and monitors flow."
          ],
          [
            "Device link",
            "Read sensor values and status from the ATmega control board over a COM port and displayed them."
          ]
        ],
        "items": [
          [
            "Splitting the delay into segments",
            "Checked the transfer path and the processing path separately, and found the bottleneck in synchronous communication that waited for each step to finish."
          ],
          [
            "Moving from sync to async",
            "Switched the communication to an asynchronous design, which reduced the delay before device replies appeared on screen."
          ],
          [
            "Finding defects before release",
            "For GMP certification I designed and ran about 200 test cases (normal, error and boundary) and found and fixed about 40 defects before release. I also took part in IEC 62304 software documentation and in cybersecurity testing and regulatory review follow-ups."
          ]
        ],
        "results": [
          [
            "Less delay",
            "Sync communication moved to async"
          ],
          [
            "~200",
            "Test cases designed and run"
          ],
          [
            "~40",
            "Defects found before release"
          ],
          [
            "Best 10",
            "2025 MEDITEK Innovation Awards (company & product)"
          ]
        ],
        "lesson": "The symptom on screen didn't reveal the cause. I had to check the path where data was passed and the path where it was processed, separately.",
        "meta": [
          [
            "Period",
            "2024.11 – 2025.10"
          ],
          [
            "Stack",
            "Python, PySide6, C#, Windows Forms, Serial (COM), ATmega"
          ]
        ]
      }
    },
    "gonggan": {
      "img": "assets/img/gonggan.jpg?v=3",
      "ko": {
        "name": "24시 공간카페 회원관리",
        "crumb": "프리랜서 / 2025–2026",
        "card": "매장 회원과 사물함 이용 기간을 관리하는 Windows 프로그램을 혼자 만들어, 납품하고 매장에 설치까지 했습니다.",
        "line": "매장 회원관리 Windows 프로그램 외주 개발",
        "stack": "C++17 · Qt 6.5 · SQLite · GitHub Actions",
        "role": "1인 외주 개발 · 설계부터 현장 설치까지",
        "sum": "매장 회원과 사물함 이용 기간을 관리하는 Windows 프로그램을 설계·개발하고, GitHub Actions로 빌드해 매장에 설치했습니다.",
        "problemTitle": "회원과 사물함 이용 기간을 한 화면에서",
        "problem": [
          "매장에서 회원을 검색하고, 사물함 번호와 이용 시작·종료일을 등록·수정·삭제할 수 있는 프로그램이 필요했습니다. 공급계약을 맺고 설계부터 설치까지 혼자 맡았습니다."
        ],
        "figCap": "실제 프로그램 화면 (고객 정보는 가렸습니다)",
        "flowTitle": "개발에서 매장 설치까지",
        "flow": [
          [
            "화면",
            "Qt 6.5"
          ],
          [
            "로직",
            "C++17"
          ],
          [
            "저장",
            "SQLite"
          ],
          [
            "빌드 · 설치",
            "GitHub Actions · 매장 PC"
          ]
        ],
        "items": [
          [
            "회원 관리 화면",
            "회원 등록·수정·삭제와 검색·정렬, 사물함 번호와 이용 기간을 관리하는 화면을 C++17·Qt 6.5로 구현했습니다."
          ],
          [
            "DB 스키마 설계",
            "회원과 이용 기간 정보를 저장하는 SQLite 테이블을 설계하고 프로그램과 연동했습니다."
          ],
          [
            "빌드와 현장 설치",
            "GitHub Actions로 Windows 빌드를 만들고, 매장에 방문해 설치한 뒤 실제 운영 환경에 맞춰 적용했습니다."
          ]
        ],
        "results": [
          [
            "납품 · 설치",
            "공급계약 체결 후 매장 운영 PC에 설치"
          ],
          [
            "1인 개발",
            "설계, 구현, 빌드, 설치"
          ]
        ],
        "meta": [
          [
            "기간",
            "2025.12 – 2026.02"
          ],
          [
            "사용 기술",
            "C++17, Qt 6.5, SQLite, GitHub Actions"
          ]
        ]
      },
      "en": {
        "name": "Study Cafe Member Manager",
        "crumb": "Freelance / 2025–2026",
        "card": "Built a Windows app for managing members and locker periods on my own, then delivered and installed it at the store.",
        "line": "Freelance Windows app for member management",
        "stack": "C++17 · Qt 6.5 · SQLite · GitHub Actions",
        "role": "Solo freelance project · from design to on-site install",
        "sum": "Designed and built a Windows app that manages members and locker rental periods, built it with GitHub Actions, and installed it at the store.",
        "problemTitle": "Members and locker periods on one screen",
        "problem": [
          "The store needed to search members and register, edit and delete locker numbers and rental start and end dates. I signed a supply contract and handled everything from design to installation on my own."
        ],
        "figCap": "The actual app screen (customer data blurred)",
        "flowTitle": "From development to the store",
        "flow": [
          [
            "UI",
            "Qt 6.5"
          ],
          [
            "Logic",
            "C++17"
          ],
          [
            "Storage",
            "SQLite"
          ],
          [
            "Build · Install",
            "GitHub Actions · store PC"
          ]
        ],
        "items": [
          [
            "Member management screen",
            "Implemented create, edit, delete, search and sort for members, plus locker numbers and rental periods, in C++17 and Qt 6.5."
          ],
          [
            "Database schema",
            "Designed the SQLite schema for members and rental periods and connected it to the app."
          ],
          [
            "Build and on-site install",
            "Produced Windows builds with GitHub Actions, then installed and configured the app at the store for its real environment."
          ]
        ],
        "results": [
          [
            "Delivered",
            "Installed on the store's PC under a supply contract"
          ],
          [
            "Solo",
            "Design, implementation, build, install"
          ]
        ],
        "meta": [
          [
            "Period",
            "2025.12 – 2026.02"
          ],
          [
            "Stack",
            "C++17, Qt 6.5, SQLite, GitHub Actions"
          ]
        ]
      },
      "cardImg": "assets/img/gonggan.jpg?v=3"
    },
    "toolguard": {
      "ko": {
        "name": "ToolGuard",
        "crumb": "SKALA 팀 프로젝트 / 2026",
        "card": "CNC 공구 이상을 알리는 서비스에서, 관리자가 승인해야 모델이 바뀌도록 해 불량 데이터가 재학습에 섞이지 않게 설계했습니다.",
        "line": "CNC 가공 전류로 공구 이상을 미리 알려주는 감시 서비스",
        "stack": "Python · TensorFlow(LSTM) · FastAPI · MLflow · Docker",
        "role": "팀 프로젝트 · 운영 흐름·감시 기준 설계, 발표",
        "sum": "CNC 가공 전류로 공구 이상을 미리 알려주는 서비스에서, 경보 이후 확인할 정보와 모델 교체·복구 기준을 설계했습니다.",
        "problemTitle": "오차가 커지면 모델을 바로 바꿔도 될까?",
        "problem": [
          "오차가 커진 모델을 자동으로 교체하는 방식은 적용하지 않았습니다. 오차 증가만으로는 정상적인 조건 변화와 점검이 필요한 이상을 구분하기 어렵고, 이상 구간을 정상으로 다시 학습하면 다음 이상을 놓칠 수 있다고 판단했습니다."
        ],
        "figCap": "관제 대시보드",
        "flowTitle": "전류 데이터에서 모델 교체까지",
        "flow": [
          [
            "전류 데이터",
            "KAMP CNC"
          ],
          [
            "정상 전류 추정",
            "LSTM"
          ],
          [
            "이상 판단",
            "실측값과의 차이"
          ],
          [
            "확인 · 승인",
            "관리자 · MLflow"
          ]
        ],
        "items": [
          [
            "정상 전류를 추정해 이상 구간 판단",
            "KAMP CNC 공개 데이터(18개 실험, 25,286행)로 정상 Y축 전류를 LSTM으로 추정하고, 실측값과의 차이로 이상 구간을 판단하는 구조를 만들었습니다."
          ],
          [
            "불량·단발 이상은 재학습에서 제외",
            "경보가 나면 관리자가 현장 상황을 확인하고 품질 결과를 등록하도록 했습니다. 양품이면서 변화가 지속되는 경우에만 후보 모델을 학습·검증합니다."
          ],
          [
            "승인 후 배포, 언제든 복구",
            "후보 모델은 관리자가 승인해야 운영에 반영되고, 거절하면 기존 모델을 유지합니다. 교체 후에도 이전 버전으로 복구할 수 있습니다. 구현에는 AI 코딩 도구를 활용했고, 재학습 차단과 승인 전 운영 모델 유지가 지켜지는지 직접 검증했습니다."
          ]
        ],
        "results": [
          [
            "7 / 8",
            "불량 런 경보, 양품 런 오경보 0건"
          ],
          [
            "7.53A → 3.73A",
            "합성 변화 실험에서 재학습 후 RMSE (약 50.5% 감소)"
          ]
        ],
        "lesson": "경보만으로는 원인을 알 수 없어서, 경보 뒤에 담당자가 확인할 정보와 기록을 함께 설계해야 했습니다.",
        "meta": [
          [
            "기간",
            "2026.09 – 2026.10"
          ],
          [
            "사용 기술",
            "Python, TensorFlow(LSTM), FastAPI, MLflow, SQLite, Docker"
          ],
          [
            "링크",
            "팀 저장소 비공개"
          ]
        ],
        "gallery": [
          [
            "assets/img/toolguard_dashboard.jpg?v=3",
            "관제 대시보드. 기록 데이터를 재생한 시연 화면으로, 실제 설비를 제어하지 않습니다."
          ],
          [
            "assets/img/toolguard_model.jpg?v=3",
            "후보 모델을 같은 구간에서 비교하고, 관리자가 교체를 승인·거절·복구하는 화면"
          ]
        ]
      },
      "en": {
        "name": "ToolGuard",
        "crumb": "SKALA team project / 2026",
        "card": "For a CNC tool-anomaly alert service, designed the flow so models change only on operator approval, keeping bad data out of retraining.",
        "line": "Early warning of CNC tool anomalies from spindle current",
        "stack": "Python · TensorFlow (LSTM) · FastAPI · MLflow · Docker",
        "role": "Team project · Operations flow and alert criteria design, presentation",
        "sum": "For a service that warns of CNC tool anomalies from machining current, I designed what operators check after an alert and the rules for replacing and rolling back models.",
        "problemTitle": "Should the model be replaced as soon as error grows?",
        "problem": [
          "We chose not to auto-replace a model whose error grew. Error alone can't tell a normal change in conditions from an anomaly that needs inspection, and retraining on anomalous data as if it were normal could hide the next anomaly."
        ],
        "figCap": "Monitoring dashboard",
        "flowTitle": "From current data to model replacement",
        "flow": [
          [
            "Current data",
            "KAMP CNC"
          ],
          [
            "Expected current",
            "LSTM"
          ],
          [
            "Anomaly check",
            "Residual vs. measured"
          ],
          [
            "Review · Approve",
            "Operator · MLflow"
          ]
        ],
        "items": [
          [
            "Estimating normal current",
            "Using the public KAMP CNC dataset (18 experiments, 25,286 rows), an LSTM estimates normal Y-axis current and the residual against the measured value flags anomalous segments."
          ],
          [
            "Keeping bad data out of retraining",
            "On an alert, an operator checks the machine and records the quality result. A candidate model is trained and validated only when parts are good and the shift persists."
          ],
          [
            "Deploy on approval, roll back anytime",
            "A candidate goes live only after approval; if rejected, the current model stays. A replaced model can be restored to the previous version. I used AI coding tools for implementation and verified myself that retraining was blocked and that the live model stayed until approval."
          ]
        ],
        "results": [
          [
            "7 / 8",
            "Defective runs alerted, 0 false alarms on good runs"
          ],
          [
            "7.53 A → 3.73 A",
            "RMSE after retraining in a synthetic shift test (about 50.5% lower)"
          ]
        ],
        "lesson": "An alert alone doesn't explain the cause, so the information and records an operator checks after an alert had to be designed too.",
        "meta": [
          [
            "Period",
            "2026.09 – 2026.10"
          ],
          [
            "Stack",
            "Python, TensorFlow (LSTM), FastAPI, MLflow, SQLite, Docker"
          ],
          [
            "Links",
            "Team repository is private"
          ]
        ],
        "gallery": [
          [
            "assets/img/toolguard_dashboard.jpg?v=3",
            "Monitoring dashboard. A demo that replays recorded data; it does not control real machines."
          ],
          [
            "assets/img/toolguard_model.jpg?v=3",
            "Comparing the candidate model on the same window, with approve, reject and restore actions"
          ]
        ]
      },
      "cardImg": "assets/img/toolguard_card.jpg?v=3"
    },
    "talence": {
      "ko": {
        "name": "TALENCE",
        "crumb": "SKALA 최종 프로젝트 / 2026",
        "card": "같은 엑셀을 다시 올려도 중복이 생기지 않는 적재 배치를 만들고, 재분석 시간을 38초에서 5초로 줄였습니다.",
        "line": "인사·원가 데이터로 프로젝트에 맞는 인력을 추천하는 시스템",
        "stack": "Java 21 · Spring Boot 3.5 · PostgreSQL · AWS EKS",
        "role": "5명 팀 · 서버 개발",
        "sum": "인사·원가 데이터를 바탕으로 프로젝트에 맞는 인력을 추천하는 시스템의 서버를 개발했습니다.",
        "problemTitle": "같은 엑셀을 두 번 올리면?",
        "problem": [
          "인력 원본 데이터는 엑셀로 들어옵니다. 같은 파일로 배치를 다시 실행해도 데이터가 중복되거나 깨지지 않아야 했습니다."
        ],
        "figCap": "추천 검토 화면",
        "items": [
          [
            "검증 후 적재하는 배치",
            "엑셀 원본을 검증한 뒤 DB에 적재하는 배치를 작성했습니다(인력 300명, 이력 1,257건). 다시 실행해도 데이터가 중복되지 않게 처리했습니다."
          ],
          [
            "외부 데이터는 비교 후 골라서 등록",
            "외부 인사 시스템 데이터를 가져와 기존 데이터와 비교한 뒤 골라서 등록하는 API를 만들었습니다. 시연은 샘플 데이터로 진행했습니다."
          ],
          [
            "무거운 분석은 작업 큐로",
            "분석 작업을 DB 작업 큐로 분리해 재분석 시간을 38초에서 5초로 줄였고, 테스트 1,100여 개를 작성했습니다."
          ]
        ],
        "results": [
          [
            "38초 → 5초",
            "재분석 시간"
          ],
          [
            "1,100여 개",
            "테스트 작성"
          ]
        ],
        "lesson": "외부에서 받은 데이터는 검증하고, 이력을 남기고, 다시 실행해도 안전해야 믿고 쓸 수 있었습니다.",
        "meta": [
          [
            "기간",
            "2026.10 – 2026.12"
          ],
          [
            "사용 기술",
            "Java 21, Spring Boot 3.5, JPA, Flyway, PostgreSQL, pgvector, Testcontainers, AWS EKS"
          ],
          [
            "링크",
            "팀 저장소 비공개"
          ]
        ],
        "gallery": [
          [
            "assets/img/talence_arch.jpg?v=3",
            "전체 시스템 아키텍처 (팀 작성)"
          ]
        ]
      },
      "en": {
        "name": "TALENCE",
        "crumb": "SKALA final project / 2026",
        "card": "Built a loading batch that stays duplicate-free when the same spreadsheet is re-uploaded, and cut re-analysis from 38 s to 5 s.",
        "line": "Staffing recommendations from HR and cost data",
        "stack": "Java 21 · Spring Boot 3.5 · PostgreSQL · AWS EKS",
        "role": "Team of 5 · Server development",
        "sum": "Built the server side of a system that recommends the right people for a project from HR and cost data.",
        "problemTitle": "What if the same spreadsheet is uploaded twice?",
        "problem": [
          "Staff data arrives as Excel files. Re-running the batch with the same file must not duplicate or corrupt data."
        ],
        "figCap": "Recommendation review screen",
        "items": [
          [
            "Validate, then load",
            "Wrote a batch that validates the Excel source before loading it (300 people, 1,257 history records) and stays duplicate-free when re-run."
          ],
          [
            "Compare before importing external data",
            "Built an API that pulls data from an external HR system, compares it with existing records and imports only selected entries. The demo used sample data."
          ],
          [
            "Heavy analysis on a job queue",
            "Moved analysis jobs to a database job queue, cutting re-analysis from 38 s to 5 s, and wrote about 1,100 tests."
          ]
        ],
        "results": [
          [
            "38 s → 5 s",
            "Re-analysis time"
          ],
          [
            "~1,100",
            "Tests written"
          ]
        ],
        "lesson": "Data from outside can be trusted only if it is validated, its history is kept, and re-running is safe.",
        "meta": [
          [
            "Period",
            "2026.10 – 2026.12"
          ],
          [
            "Stack",
            "Java 21, Spring Boot 3.5, JPA, Flyway, PostgreSQL, pgvector, Testcontainers, AWS EKS"
          ],
          [
            "Links",
            "Team repository is private"
          ]
        ],
        "gallery": [
          [
            "assets/img/talence_arch.jpg?v=3",
            "Overall system architecture (team diagram)"
          ]
        ]
      },
      "visual": "batch"
    },
    "esp32": {
      "img": "assets/img/esp32.jpg?v=3",
      "ko": {
        "name": "ESP32 IoT 스위치",
        "crumb": "개인 프로젝트 / 2025",
        "card": "벽 스위치를 앱으로도 켜고 끌 수 있도록 회로, 펌웨어, iOS 앱을 직접 만들어 집에 설치했습니다.",
        "line": "벽 스위치를 앱으로도 켜고 끌 수 있게 바꾼 프로젝트",
        "stack": "ESP32 · Relay · BLE · SwiftUI",
        "role": "개인 프로젝트 · 회로, 펌웨어, iOS 앱",
        "sum": "집 전원 스위치를 벽과 앱 어느 쪽에서도 켜고 끌 수 있게 바꾸고, 실제 220V 스위치에 설치했습니다.",
        "figCap": "릴레이 회로와 제어 앱",
        "items": [
          [
            "방식 비교 후 릴레이 채택",
            "모터로 스위치를 누르는 방식과 비교한 뒤 릴레이 방식으로 구현했습니다."
          ],
          [
            "벽 스위치와 앱을 함께",
            "3로 스위치 회로를 구성해 벽 스위치와 앱 어느 쪽으로도 켜고 끌 수 있게 하고, 실제 220V 스위치에 설치했습니다."
          ],
          [
            "연결 상태 관리",
            "BLE로 ESP32와 iOS 앱 간 연결 상태를 관리하고 제어 명령을 주고받았습니다."
          ]
        ],
        "lesson": "장치를 제어하는 것보다, 지금 장치가 어떤 상태인지 상위 프로그램이 정확히 아는 것이 더 어려웠습니다.",
        "meta": [
          [
            "기간",
            "2025.08 – 2025.09"
          ],
          [
            "사용 기술",
            "ESP32(Arduino), Relay, BLE, SwiftUI, CoreBluetooth"
          ],
          [
            "링크",
            "<a href=\"https://github.com/Hashswim/IoT_switch\" target=\"_blank\" rel=\"noopener\">github.com/Hashswim/IoT_switch</a>"
          ]
        ]
      },
      "en": {
        "name": "ESP32 IoT Switch",
        "crumb": "Personal project / 2025",
        "card": "Built the circuit, firmware and iOS app to switch a wall light from an app, and installed it at home.",
        "line": "Turning a wall switch into an app-controlled switch",
        "stack": "ESP32 · Relay · BLE · SwiftUI",
        "role": "Personal project · Circuit, firmware, iOS app",
        "sum": "Made a home light switch controllable from both the wall and an app, and installed it on a real 220 V switch.",
        "figCap": "Relay circuit and the control app",
        "items": [
          [
            "Choosing a relay",
            "Compared a motor that presses the switch with a relay, and went with the relay."
          ],
          [
            "Wall switch and app together",
            "Wired a three-way switch circuit so either the wall switch or the app can toggle the light, installed on a real 220 V switch."
          ],
          [
            "Tracking connection state",
            "Managed the BLE connection state between the ESP32 and the iOS app and exchanged control commands."
          ]
        ],
        "lesson": "Controlling the device was easier than making sure the app always knew the device's real state.",
        "meta": [
          [
            "Period",
            "2025.08 – 2025.09"
          ],
          [
            "Stack",
            "ESP32 (Arduino), Relay, BLE, SwiftUI, CoreBluetooth"
          ],
          [
            "Links",
            "<a href=\"https://github.com/Hashswim/IoT_switch\" target=\"_blank\" rel=\"noopener\">github.com/Hashswim/IoT_switch</a>"
          ]
        ]
      },
      "cardImg": "assets/img/esp32.jpg?v=3"
    },
    "anigen": {
      "img": "assets/img/anigen.jpg?v=3",
      "ko": {
        "name": "AniGen",
        "crumb": "개인 프로젝트 / 2024",
        "card": "Stable Diffusion을 압축·변환해 서버 없이 아이폰에서 돌아가는 이미지 생성 앱을 App Store에 출시했습니다.",
        "line": "Stable Diffusion을 아이폰에서 바로 돌리는 앱, App Store 출시",
        "stack": "Python · Core ML · Diffusers · SwiftUI",
        "role": "개인 프로젝트 · App Store 출시",
        "sum": "Stable Diffusion 모델을 서버 없이 아이폰에서 바로 돌리는 이미지 생성 앱을 만들어 App Store에 출시했습니다.",
        "figCap": "App Store 스크린샷",
        "items": [
          [
            "모델 압축과 변환",
            "Stable Diffusion 1.5 모델을 6-bit로 압축하고 Core ML로 변환해 서버 없이 기기에서 추론했습니다."
          ],
          [
            "출시 후 리팩토링",
            "출시 후 기능을 늘리면서 MVVM 구조와 Swift Concurrency로 리팩토링했습니다."
          ],
          [
            "과정 공유",
            "자료가 적던 변환 과정을 정리해 공유하고 Hugging Face Diffusers에 이슈를 제보했습니다."
          ]
        ],
        "lesson": "작은 장비에 모델을 올리려면 압축, 변환, 배포 후 관리까지 같이 봐야 했습니다.",
        "meta": [
          [
            "기간",
            "2024.07"
          ],
          [
            "사용 기술",
            "Python, Core ML, Diffusers, SwiftUI"
          ],
          [
            "링크",
            "<a href=\"https://github.com/Hashswim/iOS_ImgGenerator\" target=\"_blank\" rel=\"noopener\">github.com/Hashswim/iOS_ImgGenerator</a>"
          ]
        ]
      },
      "en": {
        "name": "AniGen",
        "crumb": "Personal project / 2024",
        "card": "Compressed and converted Stable Diffusion to run on iPhone with no server, and shipped it on the App Store.",
        "line": "On-device Stable Diffusion for iPhone, shipped on the App Store",
        "stack": "Python · Core ML · Diffusers · SwiftUI",
        "role": "Personal project · Shipped on the App Store",
        "sum": "An image generation app that runs Stable Diffusion on the iPhone itself, with no server, released on the App Store.",
        "figCap": "App Store screenshots",
        "items": [
          [
            "Compressing and converting the model",
            "Quantized Stable Diffusion 1.5 to 6-bit and converted it to Core ML for on-device inference."
          ],
          [
            "Refactoring after launch",
            "As features grew after release, refactored to MVVM with Swift Concurrency."
          ],
          [
            "Sharing the process",
            "Documented the poorly documented conversion process and reported an issue to Hugging Face Diffusers."
          ]
        ],
        "lesson": "Putting a model on a small device meant handling compression, conversion and post-release maintenance together.",
        "meta": [
          [
            "Period",
            "2024.07"
          ],
          [
            "Stack",
            "Python, Core ML, Diffusers, SwiftUI"
          ],
          [
            "Links",
            "<a href=\"https://github.com/Hashswim/iOS_ImgGenerator\" target=\"_blank\" rel=\"noopener\">github.com/Hashswim/iOS_ImgGenerator</a>"
          ]
        ]
      },
      "cardImg": "assets/img/anigen.jpg?v=3"
    },
    "zipsa": {
      "ko": {
        "name": "ZIP 보금자리",
        "crumb": "SKALA 팀 프로젝트 / 2026",
        "line": "청년 주거 정책·공공임대·실거래가를 조건에 맞게 모아 보여주는 서비스",
        "role": "팀 프로젝트 · PM",
        "sum": "청년 주거 정책, 공공임대, 실거래가, 대출 정보를 사용자 조건에 맞게 모아 보여주는 서비스입니다.",
        "items": [
          [
            "수집과 판정의 역할 분리",
            "공공 API·RSS 6곳의 수집 배치는 정리와 적재만 하고 판정은 서버가 하도록 나누고, 실행 이력을 기록했습니다."
          ],
          [
            "LLM이 실패해도 멈추지 않게",
            "판정은 규칙으로 하고 LLM은 설명 문장만 만들게 해서, LLM이 실패해도 서비스가 멈추지 않게 했습니다."
          ],
          [
            "규모",
            "REST API 37개, 테이블 17개 규모로 구현했고, 계약서 조항 검색용 RAG는 설계까지 진행했습니다."
          ]
        ],
        "lesson": "수집과 판정을 나눠 두니 한쪽이 바뀌어도 다른 쪽은 그대로였습니다.",
        "meta": [
          [
            "기간",
            "2026.08 – 2026.09"
          ],
          [
            "사용 기술",
            "Java 21, Spring Boot, Spring AI, PostgreSQL, Python, Docker Compose"
          ],
          [
            "링크",
            "<a href=\"https://github.com/Hashswim/ZipSa\" target=\"_blank\" rel=\"noopener\">github.com/Hashswim/ZipSa</a>"
          ]
        ]
      },
      "en": {
        "name": "ZIP Bogeumjari",
        "crumb": "SKALA team project / 2026",
        "line": "Housing policy, public rentals and prices matched to young renters",
        "role": "Team project · PM",
        "sum": "A service that gathers youth housing policies, public rentals, real-estate prices and loan information that match a user's conditions.",
        "items": [
          [
            "Separating collection from decisions",
            "Collection batches for six public APIs and RSS feeds only clean and load data; the server makes eligibility decisions. Every run is logged."
          ],
          [
            "Still working when the LLM fails",
            "Eligibility is rule-based and the LLM only writes explanations, so the service keeps working if the LLM fails."
          ],
          [
            "Scope",
            "37 REST APIs and 17 tables. A RAG search over contract clauses was designed but not implemented."
          ]
        ],
        "lesson": "With collection and decisions separated, changing one side left the other untouched.",
        "meta": [
          [
            "Period",
            "2026.08 – 2026.09"
          ],
          [
            "Stack",
            "Java 21, Spring Boot, Spring AI, PostgreSQL, Python, Docker Compose"
          ],
          [
            "Links",
            "<a href=\"https://github.com/Hashswim/ZipSa\" target=\"_blank\" rel=\"noopener\">github.com/Hashswim/ZipSa</a>"
          ]
        ]
      }
    },
    "split": {
      "ko": {
        "name": "Split-Detection Network",
        "crumb": "졸업작품 / 2021",
        "line": "딥페이크 영상 판별 모델과 웹 서비스, 졸업작품 우수상",
        "role": "4명 팀 · 모델 설계, 학습 데이터 처리, 웹 배포",
        "sum": "딥페이크 영상을 판별하는 모델과 웹 서비스를 만들어 가천대 소프트웨어학과 졸업작품 발표회에서 우수상을 받았습니다.",
        "items": [
          [
            "두 모델을 고르는 구조",
            "GAN / Non-GAN 탐지 모델 두 개와 이를 고르는 selector를 결합한 구조를 설계했습니다."
          ],
          [
            "조건별 학습 데이터 분리",
            "해상도·압축 정도별로 학습 데이터를 나눠 성능 차이를 줄이고, Flask와 Vue.js로 배포했습니다."
          ]
        ],
        "lesson": "입력 조건이 바뀌면 결과도 바뀌어서, 조건을 나눠 관리해야 결과를 믿을 수 있었습니다.",
        "meta": [
          [
            "기간",
            "2020.04 – 2021.06"
          ],
          [
            "사용 기술",
            "Python, PyTorch, Flask, Vue.js"
          ],
          [
            "링크",
            "<a href=\"https://github.com/neolgu/Split-Detection-Network\" target=\"_blank\" rel=\"noopener\">github.com/neolgu/Split-Detection-Network</a>"
          ]
        ]
      },
      "en": {
        "name": "Split-Detection Network",
        "crumb": "Graduation project / 2021",
        "line": "Deepfake video detection model and web service, Excellence Award",
        "role": "Team of 4 · Model design, training data, web deployment",
        "sum": "A deepfake video detection model and web service that won the Excellence Award at Gachon University's software graduation exhibition.",
        "items": [
          [
            "Choosing between two models",
            "Combined two detectors (GAN and non-GAN) with a selector that picks between them."
          ],
          [
            "Splitting data by condition",
            "Split training data by resolution and compression level to reduce performance gaps, and deployed with Flask and Vue.js."
          ]
        ],
        "lesson": "When input conditions changed, results changed too, so conditions had to be managed separately before the results could be trusted.",
        "meta": [
          [
            "Period",
            "2020.04 – 2021.06"
          ],
          [
            "Stack",
            "Python, PyTorch, Flask, Vue.js"
          ],
          [
            "Links",
            "<a href=\"https://github.com/neolgu/Split-Detection-Network\" target=\"_blank\" rel=\"noopener\">github.com/neolgu/Split-Detection-Network</a>"
          ]
        ]
      }
    }
  },
  "experience": {
    "ko": [
      {
        "org": "디지털센트",
        "role": "연구개발팀 연구원 · 계약직",
        "date": "2024.11 – 2025.10",
        "items": [
          "Python·PySide6로 후각 검사 화면, C#·Windows Forms로 발향장치 12종 제어·유량 모니터링 프로그램 구현",
          "COM 포트로 ATmega 제어보드의 센서값·상태를 받아 표시, 시제품 제작 업체와 장치·SW 통합 검증",
          "통합 후 응답 지연을 추적해 동기 통신 병목을 찾고, 비동기 통신으로 바꿔 지연 단축",
          "GMP 인증 대응 테스트케이스 200여 건 작성·실행, 출시 전 결함 40여 건 수정, IEC 62304 기반 SW 문서화",
          "2025 MEDITEK Innovation Awards Best 10 (회사·제품)"
        ],
        "stack": "Python · PySide6 · C# WinForms · Serial(COM) · Flutter · scikit-learn"
      },
      {
        "org": "24시 공간카페",
        "role": "프리랜서 · 외주 개발",
        "date": "2025.12 – 2026.02",
        "items": [
          "C++17·Qt 6.5로 매장 회원관리 Windows 프로그램 설계·개발, SQLite 테이블 설계·연동",
          "GitHub Actions로 Windows 빌드, 공급계약 체결 후 매장에 방문 설치"
        ],
        "stack": "C++17 · Qt 6.5 · SQLite · GitHub Actions"
      },
      {
        "org": "뉴로클",
        "role": "Application Engineer 인턴",
        "date": "2021.01 – 2021.02",
        "items": [
          "딥러닝 비전 검사 SW(AutoML) 신규 기능 검증, 시나리오 기반 테스트, Jira로 버그 리포팅",
          "테스트용 이미지 데이터 전처리"
        ]
      },
      {
        "org": "가천대학교",
        "role": "소프트웨어학과 학사",
        "date": "2018.03 – 2023.08",
        "items": [
          "졸업작품 Split-Detection Network로 졸업작품 발표회 우수상"
        ]
      }
    ],
    "en": [
      {
        "org": "Digital Cent",
        "role": "R&D Engineer · Contract",
        "date": "2024.11 – 2025.10",
        "items": [
          "Built the olfactory test screen in Python/PySide6 and a C# Windows Forms program to control 12 scent units and monitor flow",
          "Read sensor values and status from an ATmega control board over COM; integration testing with the prototype manufacturer",
          "Traced post-integration latency to synchronous communication and reduced it by moving to async",
          "Wrote and ran ~200 test cases for GMP certification, fixed ~40 defects before release, IEC 62304 documentation",
          "2025 MEDITEK Innovation Awards Best 10 (company & product)"
        ],
        "stack": "Python · PySide6 · C# WinForms · Serial (COM) · Flutter · scikit-learn"
      },
      {
        "org": "24-hour Study Cafe",
        "role": "Freelance developer",
        "date": "2025.12 – 2026.02",
        "items": [
          "Designed and built a member-management Windows app in C++17/Qt 6.5 with a SQLite database",
          "Windows builds with GitHub Actions; installed on site under a supply contract"
        ],
        "stack": "C++17 · Qt 6.5 · SQLite · GitHub Actions"
      },
      {
        "org": "Neurocle",
        "role": "Application Engineer Intern",
        "date": "2021.01 – 2021.02",
        "items": [
          "Tested new features of a deep-learning vision inspection tool (AutoML), scenario-based testing, bug reports in Jira",
          "Prepared test image data"
        ]
      },
      {
        "org": "Gachon University",
        "role": "B.S. in Software",
        "date": "2018.03 – 2023.08",
        "items": [
          "Excellence Award at the graduation exhibition for Split-Detection Network"
        ]
      }
    ]
  },
  "education": {
    "ko": {
      "skala": {
        "name": "SKALA (SK AI Leader Academy) 4기",
        "desc": "SK AX · 2026.07 – 2026.12 수료 · AI 서비스를 기획·개발·운영까지 다루는 6개월 과정",
        "items": [
          "빌드·배포: Docker·Harbor, Jenkins·GitHub Actions CI, Argo CD, Kubernetes, AWS",
          "AIOps: FastAPI 모델 서빙, MLflow 품질 게이트를 통과한 모델만 승격, 미통과 시 기존 모델 유지",
          "백엔드·DB: Spring Boot API 입력 검증, PostgreSQL 제약조건 설계",
          "생성형 AI: RAG, LoRA, MCP·AI Agent"
        ]
      },
      "other": [
        [
          "2024.02 – 2024.07",
          "실무형 iOS 앱 개발자 양성과정 · 팀스파르타 · 720시간 수료"
        ]
      ],
      "certs": [
        [
          "2026.09",
          "정보처리기사"
        ],
        [
          "2026.09",
          "SQLD"
        ],
        [
          "2026.08",
          "TOEIC Speaking IM3"
        ],
        [
          "2025.09",
          "MEDITEK Innovation Awards Best 10 (회사·제품)"
        ],
        [
          "2021.06",
          "가천대 소프트웨어학과 졸업작품 우수상"
        ],
        [
          "2016.08",
          "한국사능력검정시험 3급"
        ]
      ]
    },
    "en": {
      "skala": {
        "name": "SKALA (SK AI Leader Academy), 4th cohort",
        "desc": "SK AX · Completed 2026.07 – 2026.12 · Six-month program on planning, building and operating AI services",
        "items": [
          "Build & deploy: Docker, Harbor, Jenkins and GitHub Actions CI, Argo CD, Kubernetes, AWS",
          "AIOps: model serving with FastAPI, promoting only models that pass an MLflow quality gate and keeping the current one otherwise",
          "Backend & DB: input validation in Spring Boot APIs, PostgreSQL constraint design",
          "Generative AI: RAG, LoRA, MCP and AI agents"
        ]
      },
      "other": [
        [
          "2024.02 – 2024.07",
          "iOS Developer Bootcamp · Team Sparta · 720 hours"
        ]
      ],
      "certs": [
        [
          "2026.09",
          "Engineer Information Processing (Korea)"
        ],
        [
          "2026.09",
          "SQLD (SQL Developer)"
        ],
        [
          "2026.08",
          "TOEIC Speaking IM3"
        ],
        [
          "2025.09",
          "MEDITEK Innovation Awards Best 10 (company & product)"
        ],
        [
          "2021.06",
          "Graduation project Excellence Award, Gachon Univ."
        ],
        [
          "2016.08",
          "Korean History Proficiency Test, Level 3"
        ]
      ]
    }
  }
};
