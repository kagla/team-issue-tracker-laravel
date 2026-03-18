# Team Issue Tracker

팀 이슈 관리 웹 애플리케이션입니다. 이슈 생성, 담당자 배정, 상태/우선순위 관리, 댓글 기능을 제공합니다.

## 기술 스택

- **Backend:** Laravel 13, PHP 8.3+
- **Frontend:** React 18, Inertia.js, Tailwind CSS
- **Database:** SQLite (기본)
- **Build:** Vite

## 설치

### 요구 사항

- PHP 8.3 이상
- Composer
- Node.js & npm

### 빠른 설치

```bash
composer setup
```

이 명령어 하나로 아래 과정이 자동 실행됩니다:

1. Composer 의존성 설치
2. `.env` 파일 생성 (`.env.example` 복사)
3. 앱 키 생성
4. 데이터베이스 마이그레이션
5. npm 의존성 설치
6. 프론트엔드 빌드

### 수동 설치

```bash
# 1. 의존성 설치
composer install
npm install

# 2. 환경 설정
cp .env.example .env
php artisan key:generate

# 3. 데이터베이스 생성 및 마이그레이션
touch database/database.sqlite
php artisan migrate

# 4. 프론트엔드 빌드
npm run build
```

## 사용법

### 개발 서버 실행

```bash
composer dev
```

Laravel 서버, Queue, 로그, Vite 개발 서버가 동시에 실행됩니다.

또는 개별 실행:

```bash
# Laravel 서버
php artisan serve

# Vite 개발 서버 (별도 터미널)
npm run dev
```

기본 접속 주소: `http://localhost:8000`

### 테스트 계정

시딩을 실행하면 테스트 계정이 생성됩니다:

```bash
php artisan db:seed
```

| 이메일 | 비밀번호 |
|---|---|
| `test@example.com` | `password` |

### 테스트

```bash
composer test
```

## 주요 기능

### 이슈 관리

- **생성/수정/삭제:** 이슈의 전체 CRUD 지원
- **상태:** `open`, `in_progress`, `resolved`, `closed`
- **우선순위:** `low`, `medium`, `high`, `critical`
- **카테고리:** `bug`, `feature`, `enhancement`
- **담당자 배정:** 팀원에게 이슈 배정 가능

### 필터링 & 검색

이슈 목록에서 상태, 우선순위, 카테고리별 필터링과 제목/설명 키워드 검색이 가능합니다.

### 대시보드

상태별, 우선순위별, 카테고리별 이슈 통계와 최근 이슈 5건을 확인할 수 있습니다.

### 댓글

각 이슈에 댓글을 작성하고 삭제할 수 있습니다.

### 인증

회원가입, 로그인, 이메일 인증, 비밀번호 재설정, 프로필 관리 기능을 지원합니다 (Laravel Breeze).

## 라이선스

[MIT license](https://opensource.org/licenses/MIT)
