import { Outlet, useNavigation } from 'react-router-dom'
import Navigation from './Navigation'

function Layout() {
  const navigation = useNavigation()
  
  return (
    <div className="layout">
      <Navigation />
      
      {/* 페이지 전환 시 로딩 표시 */}
      {navigation.state === 'loading' && (
        <div className="loading-bar">
          <div className="loading-progress"></div>
        </div>
      )}
      
      <main className="main-content">
        {/* 자식 라우트가 여기에 렌더링됨 */}
        <Outlet />
      </main>
      
      <footer className="footer">
        <p>© 2024 React Router Data Mode 학습 프로젝트</p>
      </footer>
    </div>
  )
}

export default Layout