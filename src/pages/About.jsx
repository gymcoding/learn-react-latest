import { useLoaderData } from 'react-router-dom'

// loader 함수 - 페이지 데이터를 미리 로딩
export async function loader() {
  // API 호출 시뮬레이션 (1초 딜레이)
  const aboutData = await new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        title: '우리에 대하여',
        description: 'React Router Data Mode를 학습하는 프로젝트입니다.',
        features: [
          '데이터 로딩 (loader)',
          '액션 처리 (action)',
          '자동 로딩 상태 관리',
          '에러 처리',
          '폼 제출 최적화'
        ],
        createdDate: new Date().toLocaleDateString('ko-KR')
      })
    }, 1)
  })
  
  return { aboutData }
}

function About() {
  const { aboutData } = useLoaderData()

  return (
    <div className="about">
      <h1>{aboutData.title}</h1>
      <p className="description">{aboutData.description}</p>
      
      <section className="features">
        <h2>주요 기능</h2>
        <ul>
          {aboutData.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </section>
      
      <section className="tech-stack">
        <h2>기술 스택</h2>
        <div className="tech-items">
          <div className="tech-item">
            <h3>React 19</h3>
            <p>최신 React 버전 사용</p>
          </div>
          <div className="tech-item">
            <h3>Vite</h3>
            <p>빠른 개발 환경 구축</p>
          </div>
          <div className="tech-item">
            <h3>React Router v7</h3>
            <p>Data Mode로 강력한 라우팅</p>
          </div>
        </div>
      </section>
      
      <footer className="about-footer">
        <small>생성일: {aboutData.createdDate}</small>
      </footer>
    </div>
  )
}

export default About