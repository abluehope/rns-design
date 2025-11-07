import React from "react";
import { Button } from "../components/Button";
import "./LandingPage.css";

function LandingPage() {
  const handleServiceClick = () => {
    console.log("서비스 보기 클릭");
  };

  const handleDownloadClick = () => {
    console.log("회사 소개서 다운로드 클릭");
  };

  const handleContactClick = () => {
    console.log("문의하기 클릭");
  };

  return (
    <div className="landing-page">
      {/* 헤더 네비게이션 */}
      <header className="landing-header">
        <div className="landing-header-content">
          {/* 로고 */}
          <div className="landing-logo">
            <div className="landing-logo-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect width="24" height="24" rx="4" fill="currentColor" />
              </svg>
            </div>
            <span className="landing-logo-text">TechCorp</span>
          </div>

          {/* 네비게이션 메뉴 */}
          <nav className="landing-nav">
            <a href="#about" className="landing-nav-item">
              회사소개
            </a>
            <a href="#service" className="landing-nav-item">
              서비스
            </a>
            <a href="#team" className="landing-nav-item">
              팀
            </a>
            <a href="#news" className="landing-nav-item">
              뉴스
            </a>
            <a href="#careers" className="landing-nav-item">
              채용
            </a>
            <a href="#contact" className="landing-nav-item">
              연락처
            </a>
          </nav>

          {/* 문의하기 버튼 */}
          <div className="landing-header-action">
            <Button
              buttonType="Primary"
              size="h29"
              pattern="text"
              onClick={handleContactClick}
            >
              문의하기
            </Button>
          </div>
        </div>
      </header>

      {/* 히어로 섹션 */}
      <section className="landing-hero">
        <div className="landing-hero-content">
          {/* 왼쪽 컨텐츠 */}
          <div className="landing-hero-left">
            <h1 className="landing-hero-title">
              혁신을 통해
              <br />
              미래를 만드는
              <br />
              기업
            </h1>
            <p className="landing-hero-description">
              우리는 최첨단 기술과 창의적인 솔루션으로 고객의 비즈니스 성공을
              돕습니다. 10년의 경험과 전문성으로 신뢰할 수 있는 파트너가
              되겠습니다.
            </p>
            <div className="landing-hero-actions">
              <Button
                buttonType="Primary"
                size="h29"
                pattern="text"
                onClick={handleServiceClick}
              >
                서비스 보기
              </Button>
              <Button
                buttonType="Secondary"
                size="h29"
                pattern="text"
                onClick={handleDownloadClick}
              >
                회사 소개서 다운로드
              </Button>
            </div>
          </div>

          {/* 오른쪽 이미지 */}
          <div className="landing-hero-right">
            <div className="landing-hero-image">
              <span className="landing-hero-image-placeholder">
                Company Hero Image
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 통계 섹션 */}
      <section className="landing-stats">
        <div className="landing-stats-content">
          <div className="landing-stat-card">
            <div className="landing-stat-value">10+</div>
            <div className="landing-stat-label">년의 경험</div>
          </div>
          <div className="landing-stat-card">
            <div className="landing-stat-value">500+</div>
            <div className="landing-stat-label">완료 프로젝트</div>
          </div>
          <div className="landing-stat-card">
            <div className="landing-stat-value">150+</div>
            <div className="landing-stat-label">글로벌 고객</div>
          </div>
          <div className="landing-stat-card">
            <div className="landing-stat-value">98%</div>
            <div className="landing-stat-label">고객 만족도</div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;

