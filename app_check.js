
(function(){
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

  var MODE = {
    start:{ic:"📍",name:"출발"},
    train:{ic:"🚆",name:"기차 · 트램"},
    bus:{ic:"🚌",name:"버스"},
    ferry:{ic:"⛴️",name:"페리"},
    car:{ic:"🚕",name:"우버 · 택시"},
    walk:{ic:"🚶",name:"도보"},
    flight:{ic:"✈️",name:"비행기"}
  };
  var CITY = {
    bne:{name:"BRISBANE", cls:"bne"},
    gc:{name:"GOLD COAST", cls:"gc"},
    syd:{name:"SYDNEY", cls:"syd"}
  };

  var BNE_H = "Brisbane Marriott Hotel, 515 Queen St";
  var SYD_M = "Meriton Suites Sussex Street, 234 Sussex St, Sydney";
  var SYD_H = "Sydney Harbour Marriott Hotel at Circular Quay, 30 Pitt St";

  var DAYS = [
    {
      key:"d1", label:"DAY 1", date:"12.14 MON", city:"bne", stay:"🏨 브리즈번 메리어트 (1/4박)",
      title:"시드니 경유 → 브리즈번, 강변 첫 저녁",
      note:"✈ <b>08:20 시드니 도착 → 13:00 국내선 → 13:30 브리즈번.</b> 브리즈번은 서머타임이 없어 <b>시드니보다 1시간 느려요</b>. 밤 비행 직후라 첫날은 호텔 근처에서 가볍게 보내요.",
      stops:[
        {nomap:1, tm:"08:20", mode:"flight", nm:"시드니 공항 국제선(T1) 도착", q:"Sydney Airport T1 International Terminal", ds:"입국심사 → 짐 찾기 → 세관. 음식·약은 입국카드에 'Yes' 체크하고 신고"},
        {nomap:1, tm:"09:30", mode:"train", nm:"국내선 터미널로 환승", q:"Sydney Airport Domestic Terminal", ds:"콴타스는 T3, 버진·젯스타는 T2 · 같은 예약이면 T1 환승 카운터에서 짐 연결, 따로 끊었으면 짐 들고 T-버스·공항철도로 이동"},
        {nomap:1, tm:"13:00", mode:"flight", nm:"시드니 → 브리즈번 국내선", q:"Brisbane Airport", ds:"비행 1시간 30분 · 내리면 시계를 1시간 뒤로"},
        {tm:"13:30", mode:"start", nm:"브리즈번 공항 (BNE) 도착", mn:"브리즈번 공항", q:"Brisbane Airport Domestic Terminal", x:900, y:72, dir:"l", ds:"짐 찾고 Rideshare(우버) 승강장으로"},
        {tm:"14:30", mode:"car", nm:"브리즈번 메리어트 호텔", mn:"메리어트 · 숙소", q:BNE_H, en:"515 Queen St, Brisbane City", x:535, y:225, dir:"l", stay:1, c:{x:560,y:40}, ds:"우버 20~25분 · 체크인(15시 전이면 짐 먼저) 후 낮잠으로 밤 비행 회복"},
        {tm:"17:30", mode:"walk", nm:"하워드 스미스 워프 · Felons 브루잉", mn:"하워드 스미스 워프", q:"Felons Brewing Co, Howard Smith Wharves", x:612, y:182, dir:"r", meal:"저녁", hero:1, ds:"호텔에서 도보 5분 · 스토리 브리지 바로 아래 강변 맥주홀 · 18:40 무렵 석양 보며 첫 저녁"},
        {tm:"20:00", mode:"walk", nm:"리버워크 산책 → 호텔", q:BNE_H, x:535, y:225, dup:1, ds:"불 켜진 스토리 브리지를 보며 강변 산책 후 일찍 휴식"}
      ]
    },
    {
      key:"d2", label:"DAY 2", date:"12.15 TUE", city:"bne", stay:"🏨 브리즈번 메리어트 (2/4박)",
      title:"코알라 · 사우스뱅크 · 캥거루 포인트 석양",
      note:"🚌 브리즈번 대중교통은 <b>버스·기차·페리·트램 전부 50센트</b>. 비자·마스터 컨택리스 카드(트래블카드 OK)를 <b>탈 때·내릴 때 모두 태그</b>하세요.",
      stops:[
        {tm:"08:30", mode:"start", nm:"브리즈번 메리어트", mn:"메리어트", q:BNE_H, x:535, y:225, dir:"l", stay:1, ds:"Queen St 버스 정류장까지 도보 10분"},
        {tm:"09:30", mode:"bus", nm:"론파인 코알라 보호구역", mn:"론파인 코알라", q:"Lone Pine Koala Sanctuary", x:60, y:556, dir:"r", hero:1, book:"입장권 온라인 예매", ds:"버스 430(Queen St)·445(Adelaide St) 약 40분 · 09:00 오픈 · 코알라 안기는 2024년 종료 → 코알라 가까이 보기 & 캥거루 먹이주기"},
        {tm:"12:30", mode:"bus", nm:"사우스뱅크 점심 & 스트리츠 비치", mn:"사우스뱅크", q:"Streets Beach, South Bank Parklands", x:365, y:535, dir:"r", meal:"점심", ds:"버스로 시내 복귀 · 리틀 스탠리 스트리트 식당가에서 점심 → 도심 속 무료 인공 해변 · 부겐빌레아 아치길(Grand Arbour) 산책"},
        {tm:"15:00", mode:"walk", nm:"퀸스 워프 · 스카이데크 전망", mn:"퀸스 워프", q:"Sky Deck, Queen's Wharf Brisbane", x:395, y:432, dir:"l", ds:"보행자 다리(네빌 보너 브리지)로 강 건너기 · 리조트 꼭대기 루프톱 전망대에서 시내 조망 (운영시간 확인)"},
        {tm:"17:45", mode:"car", nm:"캥거루 포인트 절벽 석양", mn:"캥거루 포인트 절벽", q:"Kangaroo Point Cliffs Lookout", x:615, y:350, dir:"r", hero:1, ds:"우버 10분 · 강 건너 시티 스카이라인을 정면으로 · 18:40 무렵 해 질 때가 하이라이트"},
        {tm:"19:15", mode:"walk", nm:"Stanley · 리버뷰 광둥요리", mn:"Stanley 디너", q:"Stanley, Howard Smith Wharves", x:612, y:182, dir:"t", meal:"저녁", book:"예약 권장", ds:"스토리 브리지 보행로로 강 건너 도보 20분 · 헤리티지 건물 2층 리버뷰 · 로스트 덕 & 딤섬"},
        {tm:"21:00", mode:"walk", nm:"호텔 복귀", q:BNE_H, x:535, y:225, dup:1, ds:"도보 5분"}
      ]
    },
    {
      key:"d3", label:"DAY 3", date:"12.16 WED", city:"gc", stay:"🏨 브리즈번 메리어트 (3/4박) · 골드코스트 당일치기",
      title:"골드코스트 당일치기 · 바다 & 쇼핑",
      note:"🚆 <b>브리즈번 Central역 → Helensvale(기차 약 1시간) → G:link 트램.</b> 2026년 8월부터 트램이 <b>벌리 헤즈까지 연장</b>돼서 서퍼스·브로드비치·벌리가 트램 하나로 이어져요. 기차·트램도 전부 50센트.",
      stops:[
        {tm:"07:45", mode:"start", nm:"브리즈번 Central역", mn:"브리즈번 Central역", q:"Central Station, Brisbane", x:90, y:62, dir:"r", ds:"호텔에서 도보 15분 · Gold Coast(Varsity Lakes)행 기차"},
        {tm:"08:50", mode:"train", nm:"Helensvale역 · 트램 환승", mn:"Helensvale 환승", q:"Helensvale Station", x:255, y:150, dir:"b", ds:"같은 역에서 G:link 트램으로 갈아타기"},
        {tm:"09:40", mode:"train", nm:"서퍼스 파라다이스 해변", mn:"서퍼스 파라다이스", q:"Surfers Paradise Beach", x:624, y:198, dir:"l", hero:1, ds:"끝없이 이어지는 금빛 해변 & 캐빌 애비뉴 산책 · 높은 데서 보고 싶으면 Q1 스카이포인트 전망대"},
        {tm:"11:45", mode:"train", nm:"벌리 헤즈 · Rick Shores 점심", mn:"Rick Shores 점심", q:"Rick Shores, Burleigh Heads", x:730, y:452, dir:"l", meal:"점심", book:"OpenTable 예약", ds:"트램 종점 Burleigh Heads 하차 · 파도 바로 앞 팬아시안 · 시그니처 모튼베이 버그 롤"},
        {tm:"13:30", mode:"walk", nm:"벌리 헤드 국립공원 해안길", mn:"벌리 국립공원", q:"Burleigh Head National Park", x:798, y:522, dir:"l", ds:"곶을 따라 걷는 Oceanview Walk(왕복 약 1시간) · 바위 너머로 서퍼스 스카이라인 · 운 좋으면 돌고래"},
        {tm:"15:30", mode:"train", nm:"퍼시픽 페어 쇼핑 & 저녁", mn:"퍼시픽 페어", q:"Pacific Fair Shopping Centre, Broadbeach", x:592, y:348, dir:"l", meal:"저녁", ds:"트램으로 북쪽 몇 정거장 · 골드코스트 최대 쇼핑몰(명품부터 호주 브랜드·마트까지) · 저녁도 여기서"},
        {tm:"19:00", mode:"train", nm:"브리즈번 복귀", q:"Central Station, Brisbane", x:90, y:62, dup:1, ds:"트램+기차 약 1시간 40분 · 21시 전후 호텔 도착"}
      ]
    },
    {
      key:"d4", label:"DAY 4", date:"12.17 THU", city:"bne", stay:"🏨 브리즈번 메리어트 (4/4박)",
      title:"시티캣 · 제임스 스트리트 · 쿠사산 야경",
      stops:[
        {tm:"08:30", mode:"start", nm:"브리즈번 메리어트", mn:"메리어트", q:BNE_H, x:535, y:225, dir:"l", stay:1, ds:"Howard Smith Wharves 선착장까지 도보 5분"},
        {tm:"09:00", mode:"ferry", nm:"시티캣 → 뉴팜 파크 & 브런치", mn:"뉴팜 파크", q:"New Farm Park, Brisbane", x:780, y:196, dir:"t", meal:"브런치", ds:"강 위를 달리는 시티캣(50센트) 약 10분 · 강변 공원 산책 → 뉴팜 동네 카페에서 브런치 (베이커리 Chouquette 추천)"},
        {tm:"11:00", mode:"walk", nm:"제임스 스트리트 쇼핑 & Hellenika 점심", mn:"제임스 스트리트", q:"James Street, Fortitude Valley", x:686, y:108, dir:"l", meal:"점심", book:"Hellenika 예약", ds:"도보 20분 / 우버 5분 · 130여 개 부티크가 모인 브리즈번 대표 쇼핑 거리 · 점심은 The Calile 호텔 풀사이드 그리스 식당 Hellenika"},
        {tm:"14:30", mode:"bus", nm:"퀸 스트리트 몰 · 시티 보태닉 가든", mn:"퀸 스트리트 몰", q:"Queen Street Mall, Brisbane", x:455, y:300, dir:"r", ds:"백화점·브랜드 쇼핑 & 브리즈번 아케이드 · 강변 보태닉 가든 산책"},
        {tm:"16:00", mode:"walk", nm:"호텔 휴식", q:BNE_H, x:535, y:225, dup:1, ds:"짐 정리 · 수영장"},
        {tm:"17:45", mode:"car", nm:"마운트 쿠사 전망대 (석양 · 야경)", mn:"쿠사산 전망대", q:"Mt Coot-tha Summit Lookout", x:72, y:236, dir:"r", hero:1, ds:"우버 20분 · 브리즈번 전체가 내려다보이는 석양과 야경 · 일몰은 18:40 무렵"},
        {nomap:1, tm:"19:15", mode:"car", nm:"시내 스테이크하우스 디너 (변경 예정)", meal:"저녁", book:"미정 · 후보 4곳", ds:"변경 예정 — The Summit은 최근 후기가 아쉬워 빼고, 브리즈번 시내 스테이크하우스(Rothwell's · Fatcow · Walter's · Black Hide) 중에서 고르는 중 · 쿠사산에서 우버 20분"}
        {tm:"20:45", mode:"car", nm:"시청 크리스마스 라이트 쇼", mn:"시청 라이트 쇼", q:"King George Square, Brisbane", x:395, y:330, dir:"l", hero:1, ds:"킹 조지 스퀘어 · 12월 4~24일 매일 19:30~자정, 15분마다 시청 외벽 프로젝션 쇼 (무료)"},
        {tm:"21:30", mode:"walk", nm:"호텔 복귀", q:BNE_H, x:535, y:225, dup:1, ds:"도보 15분 / 우버 5분"}
      ]
    },
    {
      key:"d5", label:"DAY 5", date:"12.18 FRI", city:"syd", stay:"🏨 메리턴 스위트 서식스 스트리트 (1/3박)",
      title:"브리즈번 → 시드니 · 달링하버 & 차이나타운",
      note:"✈ <b>12:05 브리즈번 출발 → 14:40 시드니 도착</b> (내리면 시계를 1시간 앞으로). 브리즈번 호텔에서 공항까지 우버 20~25분, <b>10:30까지 공항 도착</b>이 목표예요.",
      stops:[
        {nomap:1, tm:"08:00", mode:"walk", nm:"하워드 스미스 워프 강변 브런치", q:"Howard Smith Wharves, Brisbane", meal:"브런치", ds:"브리즈번 마지막 아침 · 스토리 브리지 보며 커피"},
        {nomap:1, tm:"09:45", mode:"car", nm:"체크아웃 → 브리즈번 공항", q:"Brisbane Airport Domestic Terminal", ds:"우버 20~25분 · 국내선은 1시간 30분 전 도착이면 여유"},
        {nomap:1, tm:"12:05", mode:"flight", nm:"브리즈번 → 시드니 국내선", q:"Sydney Airport Domestic Terminal", ds:"비행 약 1시간 35분"},
        {tm:"14:40", mode:"start", nm:"시드니 공항 국내선 도착", mn:"시드니 공항", q:"Sydney Airport Domestic Terminal", x:540, y:568, dir:"r", ds:"짐 찾고 공항철도 or 우버"},
        {tm:"15:40", mode:"train", nm:"메리턴 스위트 서식스 스트리트", mn:"메리턴 · 숙소", q:SYD_M, en:"234 Sussex St, Sydney", x:300, y:330, dir:"r", stay:1, ds:"공항철도 Town Hall역 약 15분 + 도보 7분 (공항역 이용료 별도) · 금요일 오후 우버는 30분 이상 걸릴 수 있어요"},
        {tm:"17:30", mode:"walk", nm:"달링 쿼터 → 달링하버 산책", mn:"달링하버", q:"Cockle Bay Wharf, Darling Harbour", x:250, y:268, dir:"l", ds:"호텔 바로 뒤가 달링 쿼터 · 코클베이 물가를 따라 바랑가루 방향으로 산책"},
        {tm:"19:00", mode:"walk", nm:"차이나타운 금요 야시장 & Mamak", mn:"차이나타운 · Mamak", q:"Mamak, 15 Goulburn St, Haymarket", x:322, y:410, dir:"r", meal:"저녁", book:"웨이팅", ds:"딕슨 스트리트 금요 야시장(보통 16~23시) 구경 → 말레이시아 로티 맛집 Mamak · 예약 불가라 줄 서는 곳"},
        {tm:"21:00", mode:"walk", nm:"호텔 복귀", q:SYD_M, x:300, y:330, dup:1, ds:"도보 7분"}
      ]
    },
    {
      key:"d6", label:"DAY 6", date:"12.19 SAT", city:"syd", stay:"🏨 메리턴 스위트 서식스 스트리트 (2/3박)",
      title:"본다이 브런치 · 해안 산책 · 피시마켓 & 카바레 크루즈",
      note:"⛴️ <b>19:30 시드니 하버 카바레 쇼 크루즈 (예약 KBT444161)</b> — <b>킹 스트리트 워프 5</b>에 <b>19:00까지 승선</b>, 22:00 같은 자리 복귀. 3코스 디너가 포함이라 피시마켓은 굴·회 위주 <b>애피타이저</b>로 가볍게. 크루즈 갑판은 바닷바람이 있으니 얇은 겉옷 하나 챙기세요.",
      stops:[
        {tm:"08:00", mode:"start", nm:"메리턴 스위트", mn:"메리턴", q:SYD_M, x:300, y:330, dir:"r", stay:1, ds:"우버로 본다이까지 20~25분 (버스 333도 가능)"},
        {tm:"08:45", mode:"car", nm:"bills 본다이 브런치", mn:"bills 본다이", q:"bills Bondi, 79 Hall St", x:856, y:430, dir:"l", meal:"브런치", book:"주말 웨이팅", ds:"리코타 핫케이크 & 스크램블 에그 — 한국인 시드니 브런치 1순위 · 주말은 대기 각오"},
        {tm:"10:15", mode:"walk", nm:"본다이 → 브론테 해안 산책로", mn:"본다이 → 브론테", q:"Bondi to Bronte Coastal Walk", x:850, y:500, dir:"l", hero:1, ds:"아이스버그 수영장 포토스팟 → 타마라마 → 브론테 약 2.5km(1시간) · 절벽 따라 걷는 바다 뷰 · 힘 남으면 쿠지까지 6km"},
        {tm:"13:00", mode:"car", nm:"패딩턴 · 옥스퍼드 스트리트", mn:"패딩턴", q:"Paddington Markets, Oxford St, Paddington", x:560, y:360, dir:"b", meal:"점심", ds:"우버 10분 · 토요일엔 패딩턴 마켓(10~16시) · 호주 디자이너 부티크·편집숍 거리 · 늦은 점심도 여기서"},
        {tm:"15:00", mode:"car", nm:"호텔 휴식 · 빨래", q:SYD_M, x:300, y:330, dup:1, ds:"객실 세탁기로 중간 빨래 한 번"},
        {tm:"16:30", mode:"walk", nm:"시드니 피시마켓 (2026 신관)", mn:"시드니 피시마켓", q:"Sydney Fish Market, Blackwattle Bay", x:142, y:304, dir:"b", meal:"애피타이저", ds:"도보 25분 / 우버 10분 · 2026년 1월 문 연 새 건물 · 19:30 크루즈 3코스 디너가 있으니 시드니 록 오이스터·회·킹프라운 위주로 가볍게 애피타이저처럼 · 해산물 매장이 일찍 닫으니 17시 전 도착"},
        {tm:"19:30", mode:"car", nm:"시드니 하버 카바레 쇼 크루즈 (3코스 디너 포함)", mn:"카바레 디너 크루즈", q:"King Street Wharf 5, 32 The Promenade, Darling Harbour, Sydney", en:"King Street Wharf 5 · 32 The Promenade, Sydney NSW 2000", x:258, y:248, dir:"l", hero:1, book:"예약 KBT444161 · 19:00 탑승", ds:"피시마켓에서 우버 10분 · 킹 스트리트 워프 5(달링하버, 윈야드역 도보 7분) · 19:00 탑승 → 19:30 출발 · 3코스 디너 + 1시간 카바레 쇼 · 22:00 같은 선착장 복귀 · 음료 등 개인 경비·팁 별도"},
        {tm:"22:00", mode:"walk", nm:"호텔 복귀", q:SYD_M, x:300, y:330, dup:1, ds:"22:00 킹 스트리트 워프 복귀 · 달링하버 산책로 따라 도보 12분"}
      ]
    },
    {
      key:"d7", label:"DAY 7", date:"12.20 SUN", city:"syd", stay:"🏨 메리턴 스위트 서식스 스트리트 (3/3박)",
      title:"가든 브런치 · 크리스마스 쇼핑 → 블루마운틴 선셋+별밤 투어",
      note:"🚐 <b>14:30 집결 · 1-5 Wheat Rd(SEA LIFE 수족관 옆) · 22~23시 종료.</b> 하나투어 <b>시드니 블루마운틴 감성 선셋+별밤 투어</b>(예약확정 <b>HX2636715434</b>) — <b>차량+한국인 가이드 포함</b>, <b>식비·여행자보험 불포함</b>이라 저녁은 미리 챙겨요. 교외의 밤은 쌀쌀하니 <b>바람막이·얇은 패딩</b> 챙기기. 일요일엔 식당 10% 주말 할증이 붙는 곳이 많아요.",
      stops:[
        {tm:"07:45", mode:"start", nm:"메리턴 스위트", mn:"메리턴", q:SYD_M, x:300, y:330, dir:"b", stay:1, ds:"우버 15분"},
        {tm:"08:00", mode:"car", nm:"The Grounds of Alexandria", mn:"그라운즈 브런치", q:"The Grounds of Alexandria", x:390, y:515, dir:"r", meal:"브런치", book:"주말 오픈런", ds:"정원·베이커리·카페가 모인 시드니 대표 브런치 명소 · 주말엔 오픈 시간 맞춰 가기"},
        {tm:"10:30", mode:"car", nm:"QVB · 퀸 빅토리아 빌딩", mn:"QVB", q:"Queen Victoria Building", x:368, y:322, dir:"r", ds:"빅토리아풍 쇼핑 아케이드 · 크리스마스 장식 포토스팟"},
        {tm:"11:30", mode:"walk", nm:"피트 스트리트 몰 · 스트랜드 아케이드", mn:"피트 스트리트 몰", q:"Pitt Street Mall, Sydney", x:405, y:270, dir:"t", ds:"웨스트필드·브랜드 쇼핑 · 근처 마틴 플레이스엔 대형 크리스마스 트리"},
        {tm:"13:00", mode:"walk", nm:"가벼운 점심 · 투어 준비", q:SYD_M, x:300, y:330, dup:1, ds:"호텔 근처에서 점심 · 겉옷·보조배터리·물 챙기기"},
        {tm:"14:30", mode:"car", nm:"블루마운틴 감성 선셋+별밤 투어 집결", mn:"데이투어 집결", q:"SEA LIFE Sydney Aquarium, 1-5 Wheat Rd, Sydney NSW 2000", en:"1-5 Wheat Rd, Sydney NSW 2000 · SEA LIFE 수족관 옆", x:222, y:292, dir:"t", book:"14:30 집결 · HX2636715434", ds:"하나투어 예약확정 HX2636715434 · 차량+한국인 가이드 포함, 식비·여행자보험 불포함 · 출발 10분 전 도착"},
        {tm:"15:00", mode:"car", nm:"블루마운틴 · 감성 선셋 & 별밤", mn:"블루마운틴", nolink:1, x:46, y:440, dir:"r", hero:1, ds:"투어 차량으로 약 1시간 30분 이동 · 선셋 뷰포인트와 별밤 감상 후 시드니로 복귀 (22~23시)"},
        {tm:"23:00", mode:"car", nm:"호텔 복귀 · 늦은 야식", q:SYD_M, x:300, y:330, dup:1, ds:"출출하면 호텔 앞 차이나타운 (늦게까지 여는 식당이 많아요)"}
      ]
    },
    {
      key:"d8", label:"DAY 8", date:"12.21 MON", city:"syd", stay:"🏨 시드니 하버 메리어트 (1/2박)",
      title:"하버 호텔로 이동 · 왓슨스베이 · 오페라하우스 석양",
      stops:[
        {tm:"10:00", mode:"start", nm:"메리턴 체크아웃", mn:"메리턴", q:SYD_M, x:300, y:330, dir:"l", ds:"우버로 서큘러 키까지 10분"},
        {tm:"10:20", mode:"car", nm:"시드니 하버 메리어트 (짐 맡기기)", mn:"하버 메리어트 · 숙소", q:SYD_H, en:"30 Pitt St, Sydney", x:402, y:232, dir:"l", stay:1, ds:"서큘러 키 바로 앞 · 체크인 전 짐 보관"},
        {tm:"11:00", mode:"ferry", nm:"왓슨스베이 · 갭 파크 & Doyles 점심", mn:"왓슨스베이", q:"Watsons Bay Wharf", x:858, y:216, dir:"b", meal:"점심", book:"Doyles 예약", hero:1, ds:"서큘러 키 → F9 페리 약 25분 · 남쪽 곶 갭 파크 절벽길 산책 → 해변 앞 Doyles에서 피시앤칩스·해산물"},
        {tm:"15:00", mode:"ferry", nm:"호텔 체크인 · 휴식", q:SYD_H, x:402, y:232, dup:1, ds:"하버뷰 객실이면 창밖이 오페라하우스"},
        {tm:"18:00", mode:"walk", nm:"로열 보태닉 가든 산책", mn:"보태닉 가든", q:"Royal Botanic Garden Sydney", x:482, y:264, dir:"b", ds:"호텔에서 도보 10분 · 하버를 끼고 도는 정원길"},
        {tm:"19:30", mode:"walk", nm:"미세스 맥쿼리 포인트 석양", mn:"미세스 맥쿼리 의자", q:"Mrs Macquarie's Chair", x:520, y:204, dir:"r", hero:1, ds:"오페라하우스와 하버브리지를 한 프레임에 · 20시 무렵 일몰 · 신혼 사진 명당"},
        {tm:"20:30", mode:"walk", nm:"허니문 디너 · Bennelong", mn:"오페라하우스 디너", q:"Bennelong, Sydney Opera House", x:432, y:196, dir:"t", meal:"저녁", book:"예약 필수", ds:"오페라하우스 돛 안의 레스토랑 · 예약 메모에 'Honeymoon' · 캐주얼하게는 Opera Bar"},
        {tm:"22:30", mode:"walk", nm:"호텔 복귀", q:SYD_H, x:402, y:232, dup:1, ds:"도보 7분"}
      ]
    },
    {
      key:"d9", label:"DAY 9", date:"12.22 TUE", city:"syd", stay:"🏨 시드니 하버 메리어트 (2/2박)",
      title:"맨리 페리 · 마지막 쇼핑 · Mr Wong · 하버 야경",
      note:"🍽 <b>Mr Wong 17:45 예약 확정</b> — 2인 · 예약자 <b>Samuel Kim</b> · 예약번호 <b>WONG-AHP73LLTZXN8</b> · 3 Bridge Lane, Sydney NSW 2000 (시드니 하버 메리어트에서 도보 4~5분). <b>12/20 17:45(현지)까지 무료 취소</b>, 그 뒤·노쇼 시 1인 <b>A$100</b>.",
      stops:[
        {tm:"08:30", mode:"start", nm:"시드니 하버 메리어트", mn:"하버 메리어트", q:SYD_H, x:402, y:232, dir:"r", stay:1, ds:"조식 후 서큘러 키 3번 부두로"},
        {tm:"09:30", mode:"ferry", nm:"맨리 비치 · 셸리 비치", mn:"맨리", q:"Manly Beach", x:868, y:84, dir:"l", meal:"점심", hero:1, ds:"F1 페리 30분 — 바다 위에서 오페라하우스·브리지 감상 · 코르소 거리 → 셸리 비치 해안길 · 해변에서 점심"},
        {tm:"14:00", mode:"ferry", nm:"기념품 쇼핑 (피트 스트리트 일대)", mn:"기념품 쇼핑", q:"Chemist Warehouse, Pitt Street Mall, Sydney", x:405, y:270, dir:"b", ds:"페리로 복귀 → Chemist Warehouse(영양제·파파우 크림) · 이솝·T2 · 마트에서 팀탐 · TRS용 영수증 챙기기"},
        {tm:"17:00", mode:"walk", nm:"호텔 · 짐 싸기", q:SYD_H, x:402, y:232, dup:1, ds:"액체류는 위탁 수하물로 · TRS 앱 미리 입력"},
        {tm:"17:45", mode:"walk", nm:"Mr Wong 디너 (17:45 예약 확정)", mn:"Mr Wong", q:"Mr Wong, 3 Bridge Lane, Sydney", en:"3 Bridge Lane, Sydney NSW 2000", x:362, y:260, dir:"l", meal:"저녁", book:"확정 WONG-AHP73LLTZXN8", ds:"호텔에서 도보 4~5분 · 2인 · 예약자 Samuel Kim · 딤섬·베이징덕 광둥식 · 12/20 17:45(현지)까지 무료 취소, 이후·노쇼 1인 A$100"}
        {tm:"20:00", mode:"walk", nm:"도스 포인트 · 더 록스 하버 야경", mn:"도스 포인트 야경", q:"Dawes Point Park, The Rocks", x:332, y:202, dir:"l", hero:1, ds:"하버브리지 바로 아래에서 보는 오페라하우스 야경 · 디저트는 근처 Pancakes on the Rocks"},
        {tm:"21:30", mode:"walk", nm:"호텔 복귀 · 마지막 밤", q:SYD_H, x:402, y:232, dup:1, ds:"서큘러 키 야경 보며 도보 10분"}
      ]
    },
    {
      key:"d10", label:"DAY 10", date:"12.23 WED", city:"syd", stay:"✈ 귀국일",
      title:"굿바이 시드니 · 귀국",
      note:"✈ <b>10:20 출발 → 07:20까지 공항 도착(3시간 전).</b> 택스리펀(TRS)은 출국심사 뒤 TRS 창구에서, 액체·큰 물건은 <b>체크인 전에</b> 먼저 보여줘야 해요. TRS는 출발 30분 전 마감.",
      stops:[
        {tm:"06:30", mode:"start", nm:"시드니 하버 메리어트 체크아웃", mn:"하버 메리어트", q:SYD_H, x:402, y:232, dir:"r", stay:1, ds:"전날 밤 익스프레스 체크아웃 요청해두기"},
        {tm:"07:15", mode:"train", nm:"시드니 공항 국제선 T1", mn:"시드니 공항 T1", q:"Sydney Airport International Terminal T1", x:540, y:568, dir:"r", fin:1, ds:"서큘러 키역 → 공항철도 International역 약 20분 (역 이용료 포함 A$23 안팎) 또는 우버 25~30분"},
        {nomap:1, tm:"10:20", mode:"flight", nm:"시드니 → 인천", q:"Sydney Airport International Terminal T1", ds:"약 10시간 40분 비행"},
        {nomap:1, tm:"19:00", mode:"flight", nm:"인천공항 도착 🎉", q:"Incheon International Airport", ds:"신혼여행 끝, 신혼 시작! 수고했어요"}
      ]
    }
  ];

  // 이동 표: 날짜별 stop 시각 -> [소요, 참고]
  var MOVE = {
    d0:{
      "17:00":["—","체크인·수하물 위탁 후 출국심사 · 면세점에서 물·간식"],
      "20:00":["10시간 20분","인천 20:00 → 시드니 08:20(+1) · 기내에서 최대한 자기"],
      "08:20":["—","12.14 시드니 T1 도착 · 입국심사 → 짐 → 국내선 환승"]
    },
    d1:{
      "08:20":["10시간 20분","인천 20:00 출발 → 시드니 08:20 도착 · 입국카드에 음식·약 'Yes' 신고"],
      "09:30":["약 10~15분","T-버스·공항철도로 국내선 이동 · 콴타스 T3, 버진·젯스타 T2"],
      "13:00":["1시간 30분","시드니 13:00 → 브리즈번 13:30 · 내리면 시계 1시간 뒤로"],
      "13:30":["—","국내선 도착 · 짐 찾고 라이드셰어(우버) 승강장으로"],
      "14:30":["우버 20~25분","체크인 15시부터 · 일찍 오면 짐만 맡기고 낮잠"],
      "17:30":["도보 5분","스토리 브리지 아래 강변 맥주홀 · 18:40 무렵 석양"],
      "20:00":["도보 5~10분","리버워크 산책 후 숙소 · 첫날은 일찍 휴식"]
    },
    d2:{
      "08:30":["도보 10분","Queen St 버스 정류장 · 50센트 요금, 탈 때·내릴 때 태그"],
      "09:30":["버스 약 40분","430(Queen St)·445(Adelaide St) · 09:00 오픈"],
      "12:30":["버스 약 30분","시내 복귀 · 리틀 스탠리 St에서 점심"],
      "15:00":["도보 10분","네빌 보너 보행자 다리로 강 건너 · 루프톱 전망대"],
      "17:45":["우버 10분","강 건너 시티 스카이라인 정면 · 일몰 18:40"],
      "19:15":["도보 20분","스토리 브리지 보행로 · 2층 리버뷰 창가석"],
      "21:00":["도보 5분","숙소 복귀"]
    },
    d3:{
      "07:45":["도보 15분","호텔 → Central역 · Gold Coast(Varsity Lakes)행"],
      "08:50":["기차 약 1시간","같은 역에서 G:link 트램으로 환승"],
      "09:40":["트램 약 40분","서퍼스 파라다이스 해변 · 캐빌 애비뉴 산책"],
      "11:45":["트램 약 25분","Burleigh Heads 종점 하차 · Rick Shores 점심"],
      "13:30":["도보 10분","Oceanview Walk 왕복 약 1시간"],
      "15:30":["트램 약 15분","브로드비치 · 골드코스트 최대 쇼핑몰"],
      "19:00":["트램+기차 약 1시간 40분","21시 전후 숙소 도착"]
    },
    d4:{
      "08:30":["도보 5분","Howard Smith Wharves 선착장"],
      "09:00":["시티캣 약 10분","50센트 · 강 위에서 보는 도심"],
      "11:00":["도보 20분 · 우버 5분","130여 개 부티크 · Hellenika 점심"],
      "14:30":["버스 약 10분","백화점·아케이드 쇼핑 · 강변 보태닉 가든 산책"],
      "16:00":["도보 10분","짐 정리 · 수영장"],
      "17:45":["우버 20분","브리즈번 전경 석양·야경 · 일몰 18:40"],
      "19:15":["우버 20분","The Summit 대신 시내 스테이크하우스로 변경 검토 중"],
      "20:45":["도보·우버 5분","12/4~24일 매일 19:30~자정, 15분마다 (무료)"],
      "21:30":["도보 15분 · 우버 5분","숙소 복귀"]
    },
    d5:{
      "08:00":["도보 5분","브리즈번 마지막 아침 · 스토리 브리지 보며 커피"],
      "09:45":["우버 20~25분","국내선은 1시간 30분 전 도착이면 여유"],
      "12:05":["1시간 35분","브리즈번 12:05 → 시드니 14:40"],
      "14:40":["—","국내선 도착 · 시계를 1시간 앞으로"],
      "15:40":["공항철도 약 15분 + 도보 7분","공항역 이용료 별도(A$18 안팎) · 금요일 오후 우버는 30분 이상"],
      "17:30":["도보 8분","달링 쿼터 바로 뒤 · 코클베이 물가 산책"],
      "19:00":["도보 10분","금요 야시장(16~23시) · Mamak은 웨이팅"],
      "21:00":["도보 7분","숙소 복귀"]
    },
    d6:{
      "08:00":["우버 20~25분","버스 333도 가능"],
      "08:45":["우버 20~25분","주말은 대기 각오 · 리코타 핫케이크"],
      "10:15":["도보 2.5km · 약 1시간","아이스버그 수영장 → 타마라마 → 브론테"],
      "13:00":["우버 10분","토요 패딩턴 마켓 10~16시"],
      "15:00":["우버 10분","객실 세탁기로 중간 빨래"],
      "16:30":["도보 25분 · 우버 10분","해산물 매장은 17시 전에 · 굴·회 위주로 가볍게"],
      "19:00":["우버 10분","킹 스트리트 워프 5 · 19:00까지 승선 → 19:30 출발"],
      "22:00":["도보 12분","같은 선착장 복귀 · 달링하버 산책로"]
    },
    d7:{
      "07:45":["—","조식 후 출발"],
      "08:00":["우버 15분","알렉산드리아 방면 · 주말엔 오픈 시간 맞춰"],
      "10:30":["차량 15~20분","빅토리아풍 아케이드 · 크리스마스 장식"],
      "11:30":["도보 5분","웨스트필드·브랜드 쇼핑 · 마틴 플레이스 트리"],
      "13:00":["도보 10분","겉옷·보조배터리·물 챙기기"],
      "14:30":["도보 12분 · 우버 5분","1-5 Wheat Rd SEA LIFE 옆 · 출발 10분 전 도착"],
      "15:00":["차량 약 1시간 30분","선셋 뷰포인트 + 별밤 · 22~23시 복귀 · 식비 불포함"],
      "23:00":["투어 차량","늦으면 호텔 앞 차이나타운에서 야식"]
    },
    d8:{
      "10:00":["—","메리턴 체크아웃 · 짐 정리"],
      "10:20":["우버 10분","서큘러 키 바로 앞 · 체크인 전 짐 보관"],
      "11:00":["F9 페리 약 25분","서큘러 키 부두 출발 · 갭 파크 절벽길"],
      "15:00":["F9 페리 약 25분 + 도보 7분","하버뷰 객실이면 창밖이 오페라하우스"],
      "18:00":["도보 10분","하버를 끼고 도는 정원길"],
      "19:30":["도보 15분","오페라하우스+하버브리지 한 프레임 · 일몰 20시"],
      "20:30":["도보 15분","오페라하우스 돛 안 · 예약 메모에 'Honeymoon'"],
      "22:30":["도보 7분","숙소 복귀"]
    },
    d9:{
      "08:30":["도보 5분","서큘러 키 3번 부두"],
      "09:30":["F1 페리 30분","바다 위에서 오페라하우스·브리지 · 셸리 비치 해안길"],
      "14:00":["F1 페리 30분 + 도보","Chemist Warehouse·이솝·T2 · TRS 영수증 챙기기"],
      "17:00":["도보 7분","액체류는 위탁 수하물로 · TRS 앱 미리 입력"],
      "17:45":["도보 4~5분","예약확정 2인 · 12/20 17:45(현지)까지 무료 취소, 이후·노쇼 1인 A$100"],
      "20:00":["도보 10분","하버브리지 아래에서 보는 오페라하우스 야경"],
      "21:30":["도보 10분","마지막 밤 · 서큘러 키 야경"]
    },
    d10:{
      "06:30":["—","전날 밤 익스프레스 체크아웃 요청해두기"],
      "07:15":["공항철도 약 20분 · 우버 25~30분","서큘러 키역 → International · A$23 안팎(역 이용료 포함)"],
      "10:20":["10시간 40분","시드니 10:20 → 인천 19:00"],
      "19:00":["—","수고했어요 🎉"]
    }
  };

  // 12.13 출국일 (지도 없이 타임라인으로만)
  var PRE = {
    key:"d0", label:"DAY 0", date:"12.13 SUN", city:"fly",
    title:"인천 → 시드니, 밤 비행",
    note:"✈ <b>20:00 인천 출발 → 다음 날 08:20 시드니 T1 도착(현지).</b> 비행 약 10시간 20분. 시드니는 한국보다 <b>2시간 빠르고</b>(서머타임), 브리즈번은 1시간 빨라요.",
    stops:[
      {tm:"17:00", mode:"start", nm:"인천공항 제1터미널 도착", ds:"체크인·수하물 위탁 → 출국심사 · 면세점에서 물·간식"},
      {tm:"20:00", mode:"flight", nm:"인천 → 시드니 (밤 비행)", ds:"약 10시간 20분 · 기내에서 최대한 자기"},
      {tm:"08:20", mode:"flight", nm:"시드니 T1 도착 (12.14)", ds:"입국심사 → 짐 찾기 → 국내선 환승"}
    ]
  };

  var TRIP = [
    {d:"12.13", w:"SUN", c:"fly", tag:"출국", t:"인천 출발", s:"20:00 밤 비행 ✈"},
    {d:"12.14", w:"MON", c:"bne", tag:"BNE", t:"브리즈번 도착", s:"강변 첫 저녁", day:0},
    {d:"12.15", w:"TUE", c:"bne", tag:"BNE", t:"코알라 · 사우스뱅크", s:"절벽 석양 · 광둥요리", day:1},
    {d:"12.16", w:"WED", c:"gc", tag:"GOLD COAST", t:"골드코스트", s:"해변 · 벌리 · 쇼핑", day:2},
    {d:"12.17", w:"THU", c:"bne", tag:"BNE", t:"쇼핑 · 쿠사산", s:"시티캣 · 라이트 쇼", day:3},
    {d:"12.18", w:"FRI", c:"syd", tag:"→ SYD", t:"시드니 이동", s:"달링하버 · 야시장", day:4},
    {d:"12.19", w:"SAT", c:"syd", tag:"SYD", t:"본다이 · 피시마켓", s:"해안길 · 카바레 크루즈", day:5},
    {d:"12.20", w:"SUN", c:"syd", tag:"SYD", t:"브런치 → 블루마운틴", s:"선셋+별밤 투어", day:6},
    {d:"12.21", w:"MON", c:"syd", tag:"SYD", t:"왓슨스베이", s:"오페라하우스 디너", day:7},
    {d:"12.22", w:"TUE", c:"syd", tag:"SYD", t:"맨리 · 쇼핑", s:"Mr Wong 17:45 · 하버 야경", day:8},
    {d:"12.23", w:"WED", c:"fly", tag:"귀국", t:"시드니 출발", s:"10:20 → 19:00 인천", day:9}
  ];

  var FOOD = [
    {c:"bne", tag:"River beer hall", nm:"Felons Brewing Co.", en:"Howard Smith Wharves, Brisbane", q:"Felons Brewing Co, Howard Smith Wharves", ord:"하우스 라거·IPA 샘플러 + 피자나 바비큐 플래터. 스토리 브리지 정면 강변 자리는 일찍 가야 있어요.", when:"DAY 1 저녁", book:"워크인 위주"},
    {c:"bne", tag:"Cantonese · riverside", nm:"Stanley", en:"Howard Smith Wharves, Brisbane", q:"Stanley, Howard Smith Wharves", ord:"광둥식 로스트 덕 + 딤섬 모둠 + XO 소스 해산물. 예약할 때 2층 창가석 요청.", when:"DAY 2 저녁", book:"예약 권장"},
    {c:"gc", tag:"Ocean-view pan Asian", nm:"Rick Shores", en:"3/43 Goodwin Tce, Burleigh Heads", q:"Rick Shores, Burleigh Heads", ord:"시그니처 <b>모튼베이 버그 롤</b>(부채새우 번)은 무조건 + 사시미·커리. 파도 바로 앞이라 창가석이 핵심.", when:"DAY 3 점심", book:"OpenTable 예약 필수"},
    {c:"bne", tag:"Greek · poolside", nm:"Hellenika @ The Calile", en:"48 James St, Fortitude Valley", q:"Hellenika, The Calile Hotel, James St", ord:"그리스식 양고기·문어 구이 + 메제 여러 개 나눠 먹기 + 화이트 와인. 호텔 수영장 옆 리조트 분위기.", when:"DAY 4 점심", book:"예약 권장"},
    {c:"bne", tag:"Steakhouse · 검토 중", nm:"브리즈번 스테이크하우스 (후보 4곳)", en:"Rothwell's · Fatcow · Walter's · Black Hide", q:"steakhouse Brisbane CBD", ord:"<b>The Summit은 최근 후기가 아쉬워 빼기로</b> 했어요. DAY 4(12.17) 저녁은 시내 스테이크하우스로 바꿀 예정 — <b>Rothwell's Bar &amp; Grill · Fatcow · Walter's Steakhouse · Black Hide</b> 중에서 고르는 중이에요. 정해지면 예약할게요.", when:"DAY 4 저녁 · 변경 예정", book:"미정"},
    {c:"syd", tag:"Malaysian · 한국인 최애", nm:"Mamak", en:"15 Goulburn St, Haymarket", q:"Mamak, 15 Goulburn St, Haymarket", ord:"<b>로티 차나이</b>(커리 찍어 먹는 로티) + 치킨·소고기 사테 + 나시 르막, 디저트는 설탕 콘 모양 <b>로티 티수</b>.", when:"DAY 5 저녁", book:"예약 불가 · 웨이팅"},
    {c:"syd", tag:"Seafood market", nm:"시드니 피시마켓", en:"Blackwattle Bay, Pyrmont", q:"Sydney Fish Market, Blackwattle Bay", ord:"<b>시드니 록 오이스터</b> 한 다스 + 랍스터 회 + 킹프라운. 매장에서 사서 물가 테이블에서. 19:30 카바레 크루즈 3코스 디너 전이라 굴·회 위주로 가볍게. 2026년 1월 새 건물로 이전.", when:"DAY 6 크루즈 전 애피타이저", book:"매장별 영업시간"},
    {c:"syd", tag:"Brunch icon", nm:"bills Bondi", en:"79 Hall St, Bondi Beach", q:"bills Bondi, 79 Hall St", ord:"<b>리코타 핫케이크</b>(바나나·허니콤 버터) + 스크램블 에그 + 플랫화이트. 주말은 대기 각오.", when:"DAY 6 브런치", book:"주말 웨이팅"},
    {c:"syd", tag:"Garden café", nm:"The Grounds of Alexandria", en:"7a/2 Huntley St, Alexandria", q:"The Grounds of Alexandria", ord:"정원 테이블에서 브런치 + 베이커리 빵 포장. 사진 명소라 오픈 시간에 맞춰 가기.", when:"DAY 7 브런치", book:"주말 오픈런"},
    {c:"syd", tag:"Fish & chips by the beach", nm:"Doyles on the Beach", en:"11 Marine Pde, Watsons Bay", q:"Doyles on the Beach, Watsons Bay", ord:"피시앤칩스 + 해산물 플래터 + 화이트 와인 한 잔. 1885년부터 이어온 해변 식당이에요.", when:"DAY 8 점심", book:"예약 권장"},
    {c:"syd", tag:"Honeymoon dinner", nm:"Bennelong (오페라하우스)", en:"Sydney Opera House, Bennelong Point", q:"Bennelong, Sydney Opera House", ord:"오페라하우스 돛 안에서 먹는 디너. 예약 메모에 <b>'Honeymoon'</b>. 캐주얼한 대안은 <b>Opera Bar</b>, 루프톱 <b>Café Sydney</b>(호텔 옆 커스텀스 하우스).", when:"DAY 8 저녁", book:"예약 필수"},
    {c:"syd", tag:"Dim sum & duck · 예약확정", nm:"Mr Wong", en:"3 Bridge Ln, Sydney NSW 2000", q:"Mr Wong, 3 Bridge Lane, Sydney", ord:"딤섬 모둠 + 베이징덕 + XO 볶음밥. <b>12/22 17:45 · 2인 예약 확정</b> (예약자 Samuel Kim · 예약번호 WONG-AHP73LLTZXN8) — 호텔에서 도보 4~5분, 12/20 17:45(현지)까지 무료 취소.", when:"DAY 9 저녁 17:45", book:"확정"},
  ];

  var HOTELS = [
    {nm:"브리즈번 메리어트 호텔", dt:"12.14 – 12.18 · 4박", q:BNE_H, en:"515 Queen St, Brisbane City QLD 4000", ds:"하워드 스미스 워프 도보 5분 · 퀸 스트리트 몰 도보 10분 · 스토리 브리지 바로 옆"},
    {nm:"메리턴 스위트 서식스 스트리트", dt:"12.18 – 12.21 · 3박", q:SYD_M, en:"234 Sussex St, Sydney NSW 2000", ds:"달링 쿼터 바로 뒤 · 차이나타운·Town Hall역·QVB 도보권 · 레지던스형"},
    {nm:"시드니 하버 메리어트 (서큘러 키)", dt:"12.21 – 12.23 · 2박", q:SYD_H, en:"30 Pitt St, Sydney NSW 2000", ds:"서큘러 키 페리 부두 앞 · 오페라하우스·더 록스 도보 5~10분 · 공항철도 서큘러 키역"}
  ];

  var APPS = [
    {k:"길찾기", nm:"구글 지도", d:"이 가이드의 모든 장소 링크가 연결돼요. 버스·기차·페리 실시간 시간표까지."},
    {k:"이동", nm:"우버 / DiDi", d:"공항 이동·밤 이동용. 한국 카드 등록 OK, 출국 전 로그인해두기."},
    {k:"예약", nm:"OpenTable", d:"Rick Shores · Doyles · Stanley 등 레스토랑 예약. 메모에 'Honeymoon'."},
    {k:"입국", nm:"Australian ETA", d:"출국 전 필수 전자여행허가. 여권 칩 스캔 + 셀카로 신청, A$20."},
    {k:"대중교통", nm:"MyTransLink · Opal Travel", d:"브리즈번·시드니 노선 조회. 결제는 컨택리스 카드로 태그하면 끝."},
    {k:"날씨", nm:"BOM Weather", d:"호주 기상청 공식 앱. 자외선 지수와 소나기 예보가 정확해요."}
  ];

  function gmap(q){ return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q); }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];}); }

  var NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs){ var e=document.createElementNS(NS,tag); for(var k in attrs) e.setAttribute(k, attrs[k]); return e; }

  function ctrl(a,b,i){
    var mx=(a.x+b.x)/2, my=(a.y+b.y)/2, dx=b.x-a.x, dy=b.y-a.y;
    var len=Math.hypot(dx,dy)||1, nx=-dy/len, ny=dx/len;
    var k=Math.min(len*0.16, 54) * (i%2 ? 1 : -1);
    return {x:mx+nx*k, y:my+ny*k};
  }
  function segD(a,b,i){ var c=b.c||ctrl(a,b,i); return "M "+a.x+" "+a.y+" Q "+c.x+" "+c.y+" "+b.x+" "+b.y; }

  var layers = document.getElementById("layers");
  var built = [];
  var current = 0;
  var mapScroll = document.getElementById("mapScroll");

  function buildDay(di){
    var day = DAYS[di];
    var ms = day.stops.filter(function(s){ return !s.nomap; });
    var g = el("g",{"class":"day-layer","data-day":di});
    g.style.display = "none";
    var stopEls = [];
    for(var i=1;i<ms.length;i++){
      var a=ms[i-1], b=ms[i];
      g.appendChild(el("path",{"class":"seg m-"+b.mode, d:segD(a,b,i)}));
    }
    ms.forEach(function(s,i){
      if(s.dup) return;
      var cls="stop"+((s.hero||s.fin)?" hero":"")+(s.stay?" stay":"")+(s.nolink?" nolink":"");
      var sg = el("g",{"class":cls, "data-i":i});
      var url = s.nolink ? null : gmap(s.q||s.nm);
      var pin;
      if(url){
        pin = el("a",{"class":"pin-a", href:url, target:"_blank", rel:"noopener"});
        pin.setAttributeNS("http://www.w3.org/1999/xlink","href",url);
        pin.setAttribute("aria-label", s.nm+" — 구글 지도에서 보기");
      } else {
        pin = el("g",{"class":"pin-a"});
      }
      pin.appendChild(el("circle",{"class":"hit", cx:s.x, cy:s.y, r:30}));
      pin.appendChild(el("circle",{"class":"dot", cx:s.x, cy:s.y, r:7}));
      sg.appendChild(pin);
      var FW=192, FH=72;
      var fo = el("foreignObject",{width:FW, height:FH, "class":"folbl"});
      var dir=s.dir||"r";
      if(dir==="l"){ fo.setAttribute("x", s.x-14-FW); fo.setAttribute("y", s.y-FH/2); }
      else if(dir==="t"){ fo.setAttribute("x", s.x-FW/2); fo.setAttribute("y", s.y-16-FH); }
      else if(dir==="b"){ fo.setAttribute("x", s.x-FW/2); fo.setAttribute("y", s.y+14); }
      else { fo.setAttribute("x", s.x+14); fo.setAttribute("y", s.y-FH/2); }
      var div=document.createElement("div");
      div.setAttribute("xmlns","http://www.w3.org/1999/xhtml");
      div.style.cssText="display:flex;height:100%;pointer-events:none;"+
        "justify-content:"+(dir==="l"?"flex-end":dir==="r"?"flex-start":"center")+";"+
        "align-items:"+(dir==="t"?"flex-end":dir==="b"?"flex-start":"center")+";";
      var lb=document.createElement(url?"a":"span");
      lb.className="lbl";
      lb.style.pointerEvents="auto";
      if(url){ lb.setAttribute("href",url); lb.setAttribute("target","_blank"); lb.setAttribute("rel","noopener"); }
      lb.innerHTML='<span class="t">'+esc(s.tm)+'</span>'+esc(s.mn||s.nm)+(url?' <span class="go">↗</span>':'');
      div.appendChild(lb); fo.appendChild(div); sg.appendChild(fo);
      g.appendChild(sg); stopEls.push(sg);
    });
    layers.appendChild(g);
    return {def:day, ms:ms, g:g, stopEls:stopEls};
  }

  // ---- 이동 요약 + 표 ----
  function mvRow(day, tm){
    var m = MOVE[day.key];
    return (m && m[tm]) || ["", ""];
  }

  function renderDay(day){
    var counts={}, order=[];
    day.stops.forEach(function(s){
      var k=s.mode||"walk";
      if(!counts[k]){ counts[k]=0; order.push(k); }
      counts[k]++;
    });
    document.getElementById("moveSum").innerHTML =
      '<span class="k">이동 요약</span>'+
      order.map(function(k){
        return '<span class="sc"><i class="dm-'+k+'"></i>'+esc((MODE[k]||MODE.walk).name)+' '+counts[k]+'</span>';
      }).join("")+
      '<span class="sc total">지점 '+day.stops.length+'곳</span>';

    var rows = day.stops.map(function(s){
      var mm = MODE[s.mode] || MODE.walk;
      var mv = mvRow(day, s.tm), dur = mv[0], tip = mv[1];
      return '<tr>'
        + '<td class="c-t"><span class="mt">'+esc(s.tm)+'</span></td>'
        + '<td class="c-n"><b>'+esc(s.nm)+'</b>'+(s.en?'<span class="sub">'+esc(s.en)+'</span>':'')+'</td>'
        + '<td class="c-m"><span class="mchip m-'+(s.mode||"walk")+'">'+mm.ic+' '+esc(mm.name)+'</span></td>'
        + '<td class="c-d">'+(dur?'<b>'+esc(dur)+'</b>':'<span class="faint">—</span>')+(tip?'<span class="sub">'+esc(tip)+'</span>':'')+'</td>'
        + '</tr>';
    }).join("");

    document.getElementById("dayTable").innerHTML =
      '<table class="mvt"><caption><span>'+esc(day.label)+' · '+esc(day.date)+'</span>'+esc(day.title)+'</caption>'
      + '<thead><tr><th>시간</th><th>일정 / 구간</th><th>교통수단</th><th>소요 · 참고</th></tr></thead>'
      + '<tbody>'+rows+'</tbody></table>';
  }

  function centerMap(D){
    if(!D) return;
    if(mapScroll.scrollWidth <= mapScroll.clientWidth+2){ mapScroll.scrollLeft = 0; return; }
    var lo=1000, hi=0;
    D.ms.forEach(function(s){
      if(s.dup) return;
      var l=s.x, r=s.x;
      if(s.dir==="l") l=s.x-150; else if(s.dir==="r"||!s.dir) r=s.x+150;
      lo=Math.min(lo,l); hi=Math.max(hi,r);
    });
    var mid=(Math.max(0,lo)+Math.min(1000,hi))/2;
    mapScroll.scrollLeft = mid/1000*mapScroll.scrollWidth - mapScroll.clientWidth/2;
  }

  var tabWrap=document.querySelector(".daytabs");
  function showDay(di){
    current=di;
    var day=DAYS[di];
    document.querySelectorAll(".base").forEach(function(b){ b.style.display = (b.id==="base-"+day.city) ? "" : "none"; });
    if(!built[di]) built[di]=buildDay(di);
    built.forEach(function(D,k){ if(D) D.g.style.display = (k===di)?"":"none"; });
    document.querySelectorAll(".daytab").forEach(function(t,k){ t.setAttribute("aria-selected", k===di?"true":"false"); });
    var tab=tabWrap.children[di];
    if(tab){
      var tr=tab.getBoundingClientRect(), wr=tabWrap.getBoundingClientRect();
      tabWrap.scrollTo({left: tabWrap.scrollLeft + (tr.left - wr.left) - (wr.width - tr.width)/2, behavior: reduce?"auto":"smooth"});
    }
    document.getElementById("cityName").textContent = CITY[day.city].name;
    document.getElementById("cityName").style.color = "var(--"+(day.city==="bne"?"euca":day.city==="gc"?"sun":"sea")+")";
    document.getElementById("dayTitle").textContent = day.label+" · "+day.title;
    document.getElementById("cityStay").textContent = day.stay||"";
    renderDay(day);
    centerMap(built[di]);
  }
  function goDay(di){
    showDay(di);
    document.getElementById("map").scrollIntoView({behavior:reduce?"auto":"smooth", block:"start"});
  }

  // tabs
  DAYS.forEach(function(day,di){
    var b=document.createElement("button");
    b.className="daytab"; b.setAttribute("role","tab");
    b.innerHTML='<span><i class="cdot cd-'+day.city+'"></i>'+day.label+'</span><span class="d">'+day.date+'</span>';
    b.addEventListener("click", function(){ showDay(di); });
    tabWrap.appendChild(b);
  });

  addEventListener("resize", function(){ centerMap(built[current]); });

  // ---- at a glance ----
  var gEl=document.getElementById("glanceDays");
  TRIP.forEach(function(t){
    var b=document.createElement("button");
    b.className="gday"+(t.day==null?" nolink":"");
    if(t.day==null){ b.setAttribute("tabindex","-1"); b.setAttribute("aria-disabled","true"); }
    b.innerHTML='<span class="dt"><b>'+t.d+'</b>'+t.w+'</span>'
      +'<span class="tagc c-'+t.c+'">'+t.tag+'</span>'
      +'<span class="tt">'+t.t+'</span><span class="ss">'+t.s+'</span>';
    if(t.day!=null) b.addEventListener("click", function(){ goDay(t.day); });
    gEl.appendChild(b);
  });

  // ---- itinerary ----
  var daysEl=document.getElementById("days");
  function dayCard(day, di){
    var c=document.createElement("article");
    c.className="daycard"+(di==null?" preday":"");
    if(di!=null) c.id="itin-"+day.key;
    var lis=day.stops.map(function(s){
      var chips="";
      if(s.stay) chips+='<span class="chip stay">숙소</span>';
      if(s.meal) chips+='<span class="chip meal">'+esc(s.meal)+'</span>';
      if(s.book) chips+='<span class="chip book">'+esc(s.book)+'</span>';
      if(s.hero) chips+='<span class="chip hero">하이라이트</span>';
      if(s.fin) chips+='<span class="chip hero">✈ 귀국편</span>';
      if(s.nomap) chips+='<span class="chip off">지도 밖</span>';
      var mi=(MODE[s.mode]||MODE.walk).ic;
      var nm = s.nolink
        ? '<span class="nm"><span class="t-nm">'+esc(s.nm)+'</span></span>'
        : '<a class="nm" href="'+gmap(s.q||s.nm)+'" target="_blank" rel="noopener"><span class="t-nm">'+esc(s.nm)+'</span><span class="pin">🗺️ 구글맵</span></a>';
      if(s.en) nm+='<span class="en" title="우버·구글맵 검색용 주소">'+esc(s.en)+'</span>';
      return '<li'+(s.nomap?' class="off"':'')+'><span class="tm">'+esc(s.tm)+'</span><span class="ic">'+mi+'</span>'+
             '<span class="bd">'+nm+'<span class="ds">'+esc(s.ds)+'</span>'+
             (chips?'<span class="chips">'+chips+'</span>':'')+'</span></li>';
    }).join("");
    c.innerHTML='<h3><span class="n"><i class="cdot cd-'+day.city+'" style="display:inline-block;width:8px;height:8px;border-radius:50%"></i>'+esc(day.label)+' <span>'+esc(day.date)+'</span></span>'+esc(day.title)+'</h3>'
      +(day.note?'<div class="daynote">'+day.note+'</div>':'')
      +'<ul class="tl">'+lis+'</ul>';
    if(di!=null){
      c.querySelector("h3").style.cursor="pointer";
      c.querySelector("h3").title="지도에서 보기";
      c.querySelector("h3").addEventListener("click", function(){ goDay(di); });
    }
    return c;
  }
  daysEl.appendChild(dayCard(PRE, null));
  DAYS.forEach(function(day, di){ daysEl.appendChild(dayCard(day, di)); });

  // ---- food ----
  var foodEl=document.getElementById("foodGrid");
  FOOD.forEach(function(f){
    var d=document.createElement("article");
    d.className="dish reveal "+f.c;
    var meta='<span class="chip">'+esc(f.when)+'</span>'+(f.book?'<span class="chip book">'+esc(f.book)+'</span>':'');
    d.innerHTML='<div class="tag">'+esc(f.tag)+'</div>'
      +'<h4><a href="'+gmap(f.q)+'" target="_blank" rel="noopener"><span class="t-nm">'+esc(f.nm)+'</span><span class="pin">🗺️ 구글맵</span></a></h4>'
      +'<span class="en">'+esc(f.en)+'</span>'
      +'<div class="ord">'+f.ord+'</div><div class="meta">'+meta+'</div>';
    foodEl.appendChild(d);
  });

  // ---- hotels ----
  var hp=document.getElementById("hotelPanel");
  HOTELS.forEach(function(h){
    var d=document.createElement("div");
    d.className="hotel";
    d.innerHTML='<div class="hn"><a href="'+gmap(h.q)+'" target="_blank" rel="noopener">'+esc(h.nm)+' ↗</a><em>'+esc(h.dt)+'</em></div>'
      +'<span class="en">'+esc(h.en)+'</span><p>'+esc(h.ds)+'</p>';
    hp.appendChild(d);
  });

  // ---- apps ----
  var appsEl=document.getElementById("apps");
  APPS.forEach(function(a){
    var d=document.createElement("div");
    d.className="app reveal";
    d.innerHTML='<div class="k">'+esc(a.k)+'</div><h5>'+esc(a.nm)+'</h5><p>'+esc(a.d)+'</p>';
    appsEl.appendChild(d);
  });

  // ---- reveal ----
  if(!reduce && "IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
    },{threshold:0.08});
    document.querySelectorAll(".reveal").forEach(function(n){ io.observe(n); });
  } else {
    document.querySelectorAll(".reveal").forEach(function(n){ n.classList.add("in"); });
  }

  // ---- share ----
  var toast=document.getElementById("toast"), tt=0;
  function ping(msg){ toast.textContent=msg; toast.classList.add("on"); clearTimeout(tt); tt=setTimeout(function(){ toast.classList.remove("on"); },1900); }
  document.getElementById("shareBtn").addEventListener("click", function(){
    var url=location.href.split("#")[0];
    if(navigator.share){ navigator.share({title:"호주 허니문 가이드", url:url}).catch(function(){}); }
    else if(navigator.clipboard){ navigator.clipboard.writeText(url).then(function(){ ping("링크를 복사했어요"); }).catch(function(){ ping(url); }); }
    else ping(url);
  });
  document.getElementById("topBtn").addEventListener("click", function(){ window.scrollTo({top:0, behavior:reduce?"auto":"smooth"}); });

  // ---- go : 첫 화면부터 DAY 1 지도 + 이동 표가 바로 보이게 ----
  showDay(0);
})();
