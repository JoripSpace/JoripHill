CREATE INDEX idx_public_posts_order ON posts(board,display_order,id) WHERE deleted_at IS NULL AND approval_status='approved' AND visibility='public';
CREATE INDEX idx_consultation_recent ON form_submissions(form_id,created_at DESC,id,status);
UPDATE site_settings SET setting_value='["dashboard","users","posts","media","settings","modules","audit","forms"]' WHERE setting_key='enabled_modules';
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('info','기본 정보','맨 위 글의 제목은 교회 이름이며, 전화번호와 주소, 안내가 홈페이지 전체에 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('info-phone','info','phone','전화번호','text',1,'[]','','02-000-0000',0,unixepoch()*1000,unixepoch()*1000),
 ('info-address','info','address','주소','text',1,'[]','','',1,unixepoch()*1000,unixepoch()*1000),
 ('info-pastor','info','pastor','담임목사','text',0,'[]','','',2,unixepoch()*1000,unixepoch()*1000),
 ('info-order','info','order','소속 교단','text',0,'[]','','',3,unixepoch()*1000,unixepoch()*1000),
 ('info-notice','info','notice','오시는 길 안내','textarea',0,'[]','한 줄에 하나씩 적습니다.','',4,unixepoch()*1000,unixepoch()*1000),
 ('info-business','info','business','사업자 정보','text',0,'[]','','사업자등록번호 000-00-00000',5,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('info','info-1','조립언덕교회','','<p>조립언덕교회</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('info-1','info-phone','033-000-0000'),
 ('info-1','info-address','강원특별자치도 평창군 조립면 언덕길 12'),
 ('info-1','info-pastor','윤태경'),
 ('info-1','info-order','기독교대한감리회'),
 ('info-1','info-notice','면사무소 앞 삼거리에서 종탑이 보이는 쪽으로 올라오세요
눈이 많이 온 날에는 아래 마을회관에 차를 두고 걸어오시는 편이 좋습니다
마당에 차 열다섯 대를 세울 수 있습니다'),
 ('info-1','info-business','고유번호 000-00-00000'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='info' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('worship','예배 시간','글 하나가 예배 하나입니다. 요일과 시각이 크게 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('worship-day','worship','day','요일','text',1,'[]','','주일',0,unixepoch()*1000,unixepoch()*1000),
 ('worship-time','worship','time','시각','text',1,'[]','','11:00',1,unixepoch()*1000,unixepoch()*1000),
 ('worship-place','worship','place','장소','text',0,'[]','','예배당',2,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('worship','worship-1','주일 낮 예배','온 마을이 함께 드립니다. 끝나면 식당에서 점심을 먹습니다.','<p>온 마을이 함께 드립니다. 끝나면 식당에서 점심을 먹습니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('worship','worship-2','어린이 예배','노래하고 만들고 뛰어놉니다. 간식이 있습니다.','<p>노래하고 만들고 뛰어놉니다. 간식이 있습니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('worship','worship-3','주일 오후 예배','찬송을 많이 부르는 짧은 예배입니다.','<p>찬송을 많이 부르는 짧은 예배입니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('worship','worship-4','수요 기도회','한 주의 가운데에서 서로의 형편을 나눕니다.','<p>한 주의 가운데에서 서로의 형편을 나눕니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('worship','worship-5','새벽 기도회','난로를 미리 피워 둡니다.','<p>난로를 미리 피워 둡니다.</p>',4,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('worship-1','worship-day','주일'),
 ('worship-1','worship-time','11:00'),
 ('worship-1','worship-place','예배당'),
 ('worship-2','worship-day','주일'),
 ('worship-2','worship-time','09:30'),
 ('worship-2','worship-place','교육관'),
 ('worship-3','worship-day','주일'),
 ('worship-3','worship-time','14:00'),
 ('worship-3','worship-place','예배당'),
 ('worship-4','worship-day','수요일'),
 ('worship-4','worship-time','19:00'),
 ('worship-4','worship-place','예배당'),
 ('worship-5','worship-day','날마다'),
 ('worship-5','worship-time','05:00'),
 ('worship-5','worship-place','작은 예배실'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='worship' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('orders','주보 예배 순서','이번 주 주보의 왼쪽 면입니다. 제목은 순서, 요약은 내용이며 맡은 사람이 함께 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('orders-who','orders','who','맡은 사람','text',0,'[]','','다 함께',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('orders','orders-1','종 울림','예배 5분 전','<p>예배 5분 전</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('orders','orders-2','찬송','눈 쌓인 길을 걸어','<p>눈 쌓인 길을 걸어</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('orders','orders-3','기도','새해를 시작하며','<p>새해를 시작하며</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('orders','orders-4','성경 봉독','시편 121편','<p>시편 121편</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('orders','orders-5','찬양','산 너머에서','<p>산 너머에서</p>',4,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('orders','orders-6','설교','산을 바라보는 사람','<p>산을 바라보는 사람</p>',5,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('orders','orders-7','나눔과 소식','생일과 이사, 아픈 이웃','<p>생일과 이사, 아픈 이웃</p>',6,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('orders','orders-8','축도','','<p>축도</p>',7,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('orders-1','orders-who','최만수 집사'),
 ('orders-2','orders-who','다 함께'),
 ('orders-3','orders-who','김순례 권사'),
 ('orders-4','orders-who','이도현'),
 ('orders-5','orders-who','성가대'),
 ('orders-6','orders-who','윤태경 목사'),
 ('orders-7','orders-who','다 함께'),
 ('orders-8','orders-who','윤태경 목사'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='orders' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('words','지난 말씀','최근 설교를 순서대로 표시합니다. 영상이나 소리 파일 주소를 넣으면 제목을 눌러 들을 수 있습니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('words-date','words','date','날짜','text',1,'[]','','2026.12.27',0,unixepoch()*1000,unixepoch()*1000),
 ('words-verse','words','verse','본문','text',1,'[]','','시편 121편',1,unixepoch()*1000,unixepoch()*1000),
 ('words-link','words','link','듣기 주소','text',0,'[]','','https://',2,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('words','words-1','밭을 쉬게 하는 겨울','아무것도 하지 않는 것처럼 보이는 계절에 땅은 가장 부지런합니다.','<p>아무것도 하지 않는 것처럼 보이는 계절에 땅은 가장 부지런합니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('words','words-2','여관에 방이 없던 밤','자리를 내어 준다는 것이 무엇인지 생각합니다.','<p>자리를 내어 준다는 것이 무엇인지 생각합니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('words','words-3','등불에 기름을 채우며','기다림은 가만히 있는 일이 아니라 준비하는 일입니다.','<p>기다림은 가만히 있는 일이 아니라 준비하는 일입니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('words','words-4','돌이 많은 밭에서','내 마음 밭의 돌을 하나씩 골라내 봅니다.','<p>내 마음 밭의 돌을 하나씩 골라내 봅니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('words-1','words-date','2026.12.27'),
 ('words-1','words-verse','레위기 25장'),
 ('words-2','words-date','2026.12.20'),
 ('words-2','words-verse','누가복음 2장'),
 ('words-3','words-date','2026.12.13'),
 ('words-3','words-verse','마태복음 25장'),
 ('words-4','words-date','2026.12.06'),
 ('words-4','words-verse','마가복음 4장'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='words' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('bus','차량 시간표','글 하나가 정류장 하나이며 차가 지나는 순서대로 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('bus-time','bus','time','타는 시각','text',1,'[]','','10:05',0,unixepoch()*1000,unixepoch()*1000),
 ('bus-back','bus','back','내려 드리는 시각','text',0,'[]','','13:20',1,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('bus','bus-1','장터 정류장','농협 맞은편 버스 표지판 앞','<p>농협 맞은편 버스 표지판 앞</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('bus','bus-2','아랫마을 회관','회관 마당에 차를 세웁니다','<p>회관 마당에 차를 세웁니다</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('bus','bus-3','솔밭 삼거리','느티나무 아래 의자','<p>느티나무 아래 의자</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('bus','bus-4','물레방앗간','다리를 건너기 전','<p>다리를 건너기 전</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('bus','bus-5','윗마을 파란 대문','마을 표지석 옆','<p>마을 표지석 옆</p>',4,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('bus','bus-6','언덕 위 교회','종탑 아래','<p>종탑 아래</p>',5,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('bus-1','bus-time','10:05'),
 ('bus-1','bus-back','13:40'),
 ('bus-2','bus-time','10:15'),
 ('bus-2','bus-back','13:30'),
 ('bus-3','bus-time','10:24'),
 ('bus-3','bus-back','13:20'),
 ('bus-4','bus-time','10:33'),
 ('bus-4','bus-back','13:12'),
 ('bus-5','bus-time','10:41'),
 ('bus-5','bus-back','13:05'),
 ('bus-6','bus-time','10:50'),
 ('bus-6','bus-back','13:00'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='bus' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('areas','구역 모임','제목은 구역 이름, 요약은 소개입니다. 앞의 5개 글을 누르면 그림 속 마을에 불이 켜집니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('areas-when','areas','when','모이는 때','text',1,'[]','','목요일 19:00',0,unixepoch()*1000,unixepoch()*1000),
 ('areas-house','areas','house','모이는 집','text',0,'[]','','박정자 권사 댁',1,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('areas','areas-1','윗마을','농사 이야기로 시작해 기도로 마칩니다.','<p>농사 이야기로 시작해 기도로 마칩니다.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('areas','areas-2','솔밭','아이를 키우는 집이 많아 저녁을 함께 먹습니다.','<p>아이를 키우는 집이 많아 저녁을 함께 먹습니다.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('areas','areas-3','물레방앗간','귀촌한 분들이 이웃을 사귀는 모임입니다.','<p>귀촌한 분들이 이웃을 사귀는 모임입니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('areas','areas-4','아랫마을','어르신들이 모여 성경을 소리 내어 읽습니다.','<p>어르신들이 모여 성경을 소리 내어 읽습니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('areas','areas-5','장터','가게 문을 닫고 모입니다.','<p>가게 문을 닫고 모입니다.</p>',4,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('areas-1','areas-when','목요일 19:00'),
 ('areas-1','areas-house','박정자 권사 댁'),
 ('areas-2','areas-when','금요일 18:30'),
 ('areas-2','areas-house','이도현 집사 댁'),
 ('areas-3','areas-when','토요일 16:00'),
 ('areas-3','areas-house','방앗간 사랑방'),
 ('areas-4','areas-when','화요일 14:00'),
 ('areas-4','areas-house','마을회관'),
 ('areas-5','areas-when','월요일 20:00'),
 ('areas-5','areas-house','조립식당'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='areas' AND p.slug=v.slug;
INSERT INTO boards(slug,name,description,default_sort,categories_enabled,created_at,updated_at) VALUES('news','교회 소식','주보의 오른쪽 면입니다. 제목과 요약, 날짜가 순서대로 표시됩니다.','display_asc',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO board_fields(id,board_slug,field_key,field_label,field_type,required,options_json,description,placeholder,sort_order,created_at,updated_at) VALUES
 ('news-date','news','date','날짜','text',1,'[]','','2027.01.03',0,unixepoch()*1000,unixepoch()*1000);
INSERT INTO posts(board,slug,title,excerpt,body,display_order,status,published,created_at,updated_at) VALUES
 ('news','news-1','떡국 잔치','낮 예배 뒤 식당에서 함께 먹습니다. 마을 누구나 오세요.','<p>낮 예배 뒤 식당에서 함께 먹습니다. 마을 누구나 오세요.</p>',0,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('news','news-2','눈 치우는 날','아침 8시, 넉가래를 들고 교회 마당에 모여 주세요.','<p>아침 8시, 넉가래를 들고 교회 마당에 모여 주세요.</p>',1,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('news','news-3','어르신 반찬 나눔','열두 집에 반찬을 전합니다. 함께 걸으실 분을 찾습니다.','<p>열두 집에 반찬을 전합니다. 함께 걸으실 분을 찾습니다.</p>',2,'published',1,unixepoch()*1000,unixepoch()*1000),
 ('news','news-4','겨울 성경 학교','사흘 동안 점심을 드립니다. 이웃 마을 아이도 올 수 있습니다.','<p>사흘 동안 점심을 드립니다. 이웃 마을 아이도 올 수 있습니다.</p>',3,'published',1,unixepoch()*1000,unixepoch()*1000);
WITH v(slug,field_id,value_text) AS (VALUES
 ('news-1','news-date','2027.01.03'),
 ('news-2','news-date','2027.01.09'),
 ('news-3','news-date','2027.01.13'),
 ('news-4','news-date','2027.01.20'))
INSERT INTO post_field_values(post_id,field_id,value_text,updated_at) SELECT p.id,v.field_id,v.value_text,unixepoch()*1000 FROM v JOIN posts p ON p.board='news' AND p.slug=v.slug;
INSERT INTO forms(id,slug,title,description,kind,fields_json,consent_text,enabled,created_at,updated_at) VALUES('consultation','consultation','차량과 방문 신청','태워 드릴 곳을 알려 주시면 토요일 저녁까지 전화드립니다.','consultation','[{"key":"worship","label":"어느 예배에 오시나요","type":"select","required":true,"options":["주일 낮 예배","어린이 예배","주일 오후 예배","수요 기도회"]},{"key":"ride","label":"어디에서 타시나요","type":"select","required":true,"options":["장터","아랫마을","솔밭","물레방앗간","윗마을","집 앞까지 부탁드려요","직접 갈게요"]},{"key":"people","label":"몇 분이 오시나요","type":"select","required":true,"options":["한 명","두 명","세 명 이상"]},{"key":"name","label":"이름","type":"text","required":true},{"key":"phone","label":"전화번호","type":"tel","required":true},{"key":"message","label":"미리 전하고 싶은 말","type":"textarea","required":false}]','이름과 전화번호, 신청 내용을 차량 운행과 방문 안내에 사용하는 데 동의합니다.',1,unixepoch()*1000,unixepoch()*1000);
