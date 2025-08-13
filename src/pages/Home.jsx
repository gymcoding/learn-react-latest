import { useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'

// loader 함수 - 페이지 진입 시 데이터 로딩
export async function loader() {
  // 실제로는 API 호출 등을 수행
  const welcomeMessage = await new Promise((resolve) => {
    setTimeout(() => {
      resolve('React Router Data Mode에 오신 것을 환영합니다!')
    }, 100)
  })
  
  return { welcomeMessage }
}

function Home() {
  const [count, setCount] = useState(0)
  const { welcomeMessage } = useLoaderData()

  return (
    <div className="home">
      <div>
        <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      
      <h1>Vite + React</h1>
      
      {/* loader로 가져온 데이터 표시 */}
      <p className="welcome-message">{welcomeMessage}</p>
      
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/pages/Home.jsx</code> and save to test HMR
        </p>
      </div>
      
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </div>
  )
}

export default Home