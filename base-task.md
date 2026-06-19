# 🚗 Smart Car Marketplace (AZ) — Full Project Plan

## 🎯 Məqsəd

Azərbaycanda maşın satış platforması yaratmaq:

- Web-first (SEO əsaslı)
- AWS serverless arxitektura
- Real product + AWS learning project
- Sonradan monetizasiya edilə bilən platforma

---

# 💡 1. CORE IDEA (Fərqləndirici xüsusiyyətlər)

Bu platforma sadəcə elan saytı deyil:

## 🔥 Unique Features

### 1. AI Bazar Qiyməti (Smart Pricing)

- Maşının real bazar qiyməti göstərilir
- “Good Deal / Overpriced” analizi

### 2. Satıcı Trust Score

- istifadəçi aktivliyi
- elan sayı
- satış tarixçəsi
- reytinq sistemi

### 3. VIN / Vehicle Info (basic)

- avtomobil məlumatlarının avtomatik çıxarılması

### 4. Şəkil + Video Elan

- şəkillər + 1 qısa video (30–60 sec)
- real vəziyyət göstərilir

### 5. Premium Listings

- elan boost
- top listing
- featured badge

---

# 🧱 2. TECH STACK (Final seçim)

## Frontend

- Next.js (SEO + SSR)

## Backend (Serverless)

- AWS Lambda (Node.js / TypeScript)

## API Layer

- API Gateway

## Database

- Amazon RDS (PostgreSQL)

## Storage

- Amazon S3 (images + videos)

## Authentication

- Amazon Cognito

## CDN

- Amazon CloudFront

## Monitoring

- Amazon CloudWatch

## Secrets

- AWS Secrets Manager

---

# 🏗️ 3. AWS ARCHITECTURE

## Basic Flow

Frontend (Next.js)
↓
API Gateway
↓
AWS Lambda (Node.js/TS)
↓
Amazon RDS (PostgreSQL)

## Media Flow (Image/Video)

Frontend
↓
Lambda (presigned URL)
↓
S3 Upload
↓
CloudFront (delivery)

---

# 🪜 4. STEP-BY-STEP ROADMAP

---

# 🟢 PHASE 0 — PLANNING

## Task 0.1 — MVP Scope

MVP funksiyalar:

- user register/login
- car create
- car list
- car detail page
- image upload
- basic filter/search

---

## Task 0.2 — Database Design

### Tables:

- users
- cars
- car_images
- car_videos
- favorites
- ratings
- premium_ads

---

# 🟢 PHASE 1 — AWS SETUP

## Task 1.1 — IAM

- IAM user yarat
- minimal permissions istifadə et

---

## Task 1.2 — RDS PostgreSQL

- database: `car_market`
- tables create

---

## Task 1.3 — S3 Bucket

- `car-market-media`
- images + videos storage
- private bucket + presigned upload

---

## Task 1.4 — Cognito

- User Pool yarat
- email / phone login
- JWT authentication

---

## Task 1.5 — API Gateway

Routes:

- /cars
- /users
- /auth
- /upload

---

# 🟢 PHASE 2 — BACKEND (AWS LAMBDA)

## Task 2.1 — Structure

/lambdas
/cars
/users
/auth
/media

---

## Task 2.2 — Cars API

- createCar
- getCars
- getCarById
- updateCar
- deleteCar

---

## Task 2.3 — Database Connection

- PostgreSQL (RDS)
- pg library istifadə et

---

## Task 2.4 — Auth Integration

- Cognito JWT verify
- protected routes

---

## Task 2.5 — Media Upload

Flow:

1. frontend request
2. Lambda presigned URL verir
3. file S3 upload edilir

---

# 🟢 PHASE 3 — FRONTEND (NEXT.JS)

## Task 3.1 — Pages

- /
- /cars
- /cars/[id]
- /create-car
- /login
- /profile

---

## Task 3.2 — SSR Listings

- SEO üçün server-side rendering

---

## Task 3.3 — Upload System

- image upload
- video upload (optional)

---

## Task 3.4 — Filters

- price
- year
- brand
- mileage

---

# 🟡 PHASE 4 — DIFFERENTIATION FEATURES

---

## Task 4.1 — AI Price Estimation (v1 simple)

- RDS-based average price calculation
- sonra AI integration əlavə etmək olar

---

## Task 4.2 — Deal Score System

score = market_price - user_price

UI:

- 🟢 Good Deal
- 🔴 Overpriced
- 🟡 Normal

---

## Task 4.3 — Trust Score

- user activity
- listing count
- engagement

---

## Task 4.4 — Premium Ads

- featured listing
- top placement
- highlighted badge

---

# 🎥 5. VIDEO FEATURE (IMPORTANT DIFFERENTIATOR)

## Task 5.1 — MVP Video Upload

- 1 video per car
- max 30–60 seconds
- S3 upload

---

## Task 5.2 — Playback

- CloudFront streaming
- video player in frontend

---

## Task 5.3 — Limitations

- max 50MB video
- compression optional (later phase)

---

# 🟠 PHASE 5 — AWS ADVANCED

## Task 5.1 — CloudFront CDN

- images + videos caching

---

## Task 5.2 — CloudWatch

- logs monitoring
- Lambda debugging

---

## Task 5.3 — Secrets Manager

- DB credentials secure storage

---

## Task 5.4 — Cost Optimization

- S3 lifecycle rules
- Lambda memory tuning

---

# 🔵 PHASE 6 — MONETIZATION

## Task 6.1 — Payment System

- featured ads payment
- subscription model

---

## Task 6.2 — Dealer Accounts

- monthly plan
- unlimited listings

---

## Task 6.3 — Analytics Dashboard

- views
- clicks
- conversion rate

---

# 💰 BUSINESS MODEL

## Free Tier

- normal listings

## Paid Features

- featured ads
- top placement
- premium badge
- dealer subscription

---

# 🧠 FINAL GOAL

Bu layihə sənə verir:

## Technical Skills

- AWS Lambda
- RDS PostgreSQL
- S3 + CloudFront
- Cognito
- API Gateway
- Serverless architecture

## Product Skills

- marketplace design
- monetization
- scaling strategy

## Career Value

- real production-level project
- portfolio + interview material

---

# 🚀 DEVELOPMENT STRATEGY

## Rule 1:

MVP-ni 2–3 həftədə çıxart

## Rule 2:

Əvvəl işləsin, sonra perfect et

## Rule 3:

AWS xidmətlərini addım-addım öyrən

---

# ✅ MVP SUCCESS CRITERIA

- user can register/login
- car listing create
- images upload
- listings show
- basic search works
